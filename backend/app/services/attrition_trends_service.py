def get_attrition_trends():

    return {
        "monthly_trends": [
            {"month": "Jan", "attrition": 12},
            {"month": "Feb", "attrition": 15},
            {"month": "Mar", "attrition": 10},
            {"month": "Apr", "attrition": 18},
            {"month": "May", "attrition": 14},
            {"month": "Jun", "attrition": 20},
            {"month": "Jul", "attrition": 16},
            {"month": "Aug", "attrition": 19},
            {"month": "Sep", "attrition": 17},
            {"month": "Oct", "attrition": 21},
            {"month": "Nov", "attrition": 18},
            {"month": "Dec", "attrition": 22},
        ],

        "department_trends": [
            {
                "department": "Sales",
                "attrition": 32,
            },
            {
                "department": "IT",
                "attrition": 21,
            },
            {
                "department": "HR",
                "attrition": 11,
            },
            {
                "department": "Finance",
                "attrition": 15,
            },
            {
                "department": "R&D",
                "attrition": 27,
            },
        ],

        "summary": {
            "total_attrition": 223,
            "highest_month": "December",
            "highest_department": "Sales",
        },
    }