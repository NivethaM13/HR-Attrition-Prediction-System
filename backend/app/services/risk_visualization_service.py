def get_risk_visualization():

    return {
        "risk_distribution": [
            {
                "name": "High",
                "value": 25,
            },
            {
                "name": "Medium",
                "value": 45,
            },
            {
                "name": "Low",
                "value": 30,
            },
        ],

        "department_analysis": [
            {
                "department": "Sales",
                "high_risk": 12,
            },
            {
                "department": "HR",
                "high_risk": 6,
            },
            {
                "department": "IT",
                "high_risk": 18,
            },
            {
                "department": "Finance",
                "high_risk": 8,
            },
        ],

        "monthly_trend": [
            {"month": "Jan", "risk": 15},
            {"month": "Feb", "risk": 18},
            {"month": "Mar", "risk": 20},
            {"month": "Apr", "risk": 24},
            {"month": "May", "risk": 17},
            {"month": "Jun", "risk": 14},
        ],
    }