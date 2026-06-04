const API_URL = 'http://localhost:8000/api';

export const predictRegression = async (data) => {
    const res = await fetch(`${API_URL}/ml/predict/regression`, {
        method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(data)
    });
    return res.json();
};

export const predictClassification = async (data) => {
    const res = await fetch(`${API_URL}/ml/predict/classification`, {
        method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(data)
    });
    return res.json();
};

export const getTopDevelopers = async () => {
    const res = await fetch(`${API_URL}/olap/stats/developers`);
    const json = await res.json();
    return json.data;
};

export const getOverview = async () => {
    const res = await fetch(`${API_URL}/olap/stats/overview`);
    const json = await res.json();
    return json.data;
};
