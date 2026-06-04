import joblib
import pandas as pd
import numpy as np
import os
import json
from models.schemas import GameFeatures

class MLService:
    def __init__(self):
        # Cargar modelos en memoria al iniciar (Singleton-like)
        base_dir = os.path.dirname(os.path.dirname(__file__))
        self.reg_model = joblib.load(os.path.join(base_dir, 'models', 'xgb_regressor.pkl'))
        self.clf_model = joblib.load(os.path.join(base_dir, 'models', 'xgb_classifier.pkl'))
        
        with open(os.path.join(base_dir, 'models', 'target_encoding_dev.json'), 'r') as f:
            self.dev_encoding = json.load(f)
        with open(os.path.join(base_dir, 'models', 'target_encoding_pub.json'), 'r') as f:
            self.pub_encoding = json.load(f)

    def _prepare_features(self, data: GameFeatures) -> pd.DataFrame:
        # Codificar categóricas manejando OOV (Out of Vocabulary) con global mean
        dev_encoded = self.dev_encoding.get(data.developer, self.dev_encoding.get('_global_mean', 0))
        pub_encoded = self.pub_encoding.get(data.publisher, self.pub_encoding.get('_global_mean', 0))
        
        # El orden debe coincidir exactamente con el entrenamiento en el notebook
        features_dict = {
            'average_forever': [data.average_forever],
            'price': [data.price],
            'initialprice': [data.initialprice],
            'discount': [data.discount],
            'ccu': [data.ccu],
            'dev_encoded': [dev_encoded],
            'pub_encoded': [pub_encoded]
        }
        return pd.DataFrame(features_dict)

    def predict_regression(self, data: GameFeatures) -> float:
        df = self._prepare_features(data)
        log_pred = self.reg_model.predict(df)[0]
        # Inversa del logaritmo
        owners_pred = np.expm1(log_pred)
        return float(owners_pred)

    def predict_classification(self, data: GameFeatures) -> tuple:
        df = self._prepare_features(data)
        # XGBoost predict devuelve un arreglo, tomamos el elemento 0
        pred_class = self.clf_model.predict(df)[0]
        # predict_proba devuelve [prob_clase_0, prob_clase_1]
        pred_prob = self.clf_model.predict_proba(df)[0][1]
        return bool(pred_class), float(pred_prob)
