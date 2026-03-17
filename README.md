## 1. 📊 Student Performance Analyzer

**Goal:** Upload exam scores → analyze trends.

**Features**

* Upload CSV of student marks
* Show:

  * Top performers
  * Subject-wise averages
  * Improvement trends
  * Failing students alert

**Pandas Work**

* `groupby()` subject/student
* `mean()`, `rank()`, `pivot_table()`
* Trend detection with rolling average

**Stack Use**

* Django → backend
* React → charts (use chart.js or recharts)
* SQLite → store uploads

**Extra**

* Predict next exam score using linear regression.

---
