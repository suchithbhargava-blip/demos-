export const dashboard = {
  "name": "HR",
  "subtitle": "Human Resources Management vesrsion 1",
  "description": "Manage employees data , attendance, leave, and hiring.",
  "stats": [
    [
      "Total Employees",
      "248",
      "+12 this quarter"
    ],
    [
      "Present Today",
      "221",
      "89% attendance"
    ],
    [
      "Leave Requests",
      "17",
      "6 awaiting approval"
    ],
    [
      "Open Positions",
      "9",
      "3 interviews today"
    ]
  ],
  "nav": [
    "Overview",
    "Employees",
    "Attendance",
    "Leave",
    "Recruitment"
  ],
  "items_title": "Team overview",
  "items": [
    [
      "Engineering",
      "Active",
      "42 employees",
      "Nisha Reddy"
    ],
    [
      "Finance",
      "Active",
      "18 employees",
      "Arjun Mehta"
    ],
    [
      "Human Resources",
      "Active",
      "12 employees",
      "Meera Iyer"
    ],
    [
      "Operations",
      "Hiring",
      "56 employees",
      "Vikram Shah"
    ]
  ],
  "activity": [
    "A leave request was submitted by Rohan",
    "3 candidates moved to interview stage",
    "Attendance report for yesterday is ready"
  ]
} as const;
