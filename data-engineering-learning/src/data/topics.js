const topics = [
  // ═══════════════════════════════════════════
  //  SECTION 1: DATA ENGINEERING FUNDAMENTALS
  // ═══════════════════════════════════════════
  {
    id: 'data-pipelines',
    title: 'Data Pipelines & ETL',
    icon: '🔄',
    category: 'Data Engineering',
    level: 'beginner',
    description: 'Learn how data flows from source to destination through Extract, Transform, Load processes.',
    content: {
      sections: [
        {
          title: 'What is a Data Pipeline?',
          body: `A **data pipeline** is a series of data processing steps where the output of one step is the input of the next. Think of it like a factory assembly line — raw materials (data) come in, get processed at each station, and a finished product comes out.

**Key Components:**
- **Source**: Where data originates (databases, APIs, files, streams)
- **Processing**: Transformations applied to the data
- **Destination (Sink)**: Where processed data is stored
- **Orchestration**: Scheduling and managing pipeline execution
- **Monitoring**: Tracking pipeline health and data quality`
        },
        {
          title: 'ETL vs ELT',
          body: `**ETL (Extract, Transform, Load):**
Traditional approach where data is transformed before loading into the target system.
- Best for: Structured data, on-premises data warehouses
- Example tools: Informatica, Talend, SSIS

**ELT (Extract, Load, Transform):**
Modern approach where raw data is loaded first, then transformed in the target system.
- Best for: Cloud data warehouses (BigQuery, Snowflake, Redshift)
- Example tools: dbt, Fivetran, Airbyte

**When to use which:**
- ETL when you need to clean sensitive data before storing
- ELT when you have powerful cloud warehouses and want flexibility
- ELT is becoming the modern standard due to cheap cloud storage`
        },
        {
          title: 'Data Pipeline Architecture',
          diagram: `
┌──────────┐    ┌──────────┐    ┌───────────┐    ┌──────────┐
│  SOURCE   │───>│ EXTRACT  │───>│ TRANSFORM │───>│   LOAD   │
│           │    │          │    │           │    │          │
│ - APIs    │    │ - Read   │    │ - Clean   │    │ - Write  │
│ - DBs     │    │ - Parse  │    │ - Enrich  │    │ - Index  │
│ - Files   │    │ - Validate│   │ - Aggregate│   │ - Verify │
│ - Streams │    │          │    │ - Join    │    │          │
└──────────┘    └──────────┘    └───────────┘    └──────────┘
                                                       │
                                                       v
                                               ┌──────────────┐
                                               │ DATA WAREHOUSE│
                                               │  / DATA LAKE  │
                                               └──────────────┘`
        },
        {
          title: 'Batch vs Stream Processing',
          body: `**Batch Processing:**
- Processes data in large groups at scheduled intervals
- Higher latency (minutes to hours)
- Tools: Apache Spark, Hadoop MapReduce, AWS Glue
- Use case: Daily sales reports, monthly analytics

**Stream Processing:**
- Processes data in real-time as it arrives
- Low latency (milliseconds to seconds)
- Tools: Apache Kafka, Apache Flink, AWS Kinesis
- Use case: Fraud detection, live dashboards, IoT monitoring

**Lambda Architecture** combines both batch and streaming layers for comprehensive data processing.`
        }
      ],
      resources: [
        { title: 'Apache Airflow Documentation', url: 'https://airflow.apache.org/docs/', desc: 'Official docs for the most popular pipeline orchestrator' },
        { title: 'Data Engineering Zoomcamp (Free)', url: 'https://github.com/DataTalksClub/data-engineering-zoomcamp', desc: 'Free comprehensive data engineering course by DataTalks.Club' },
        { title: 'Fundamentals of Data Engineering (Book)', url: 'https://www.oreilly.com/library/view/fundamentals-of-data/9781098108298/', desc: 'Essential book by Joe Reis & Matt Housley' },
        { title: 'dbt Learn (Free)', url: 'https://courses.getdbt.com/', desc: 'Free courses on modern data transformation with dbt' }
      ]
    },
    codeSnippets: [
      {
        title: 'Simple ETL Pipeline with Python',
        language: 'python',
        code: `import json
import csv
from datetime import datetime

# ═══ EXTRACT ═══
def extract_from_api():
    """Simulate extracting data from an API"""
    raw_data = [
        {"id": 1, "name": "Alice", "purchase": 150.50, "date": "2024-01-15", "status": "completed"},
        {"id": 2, "name": "Bob", "purchase": 89.99, "date": "2024-01-15", "status": "pending"},
        {"id": 3, "name": "Charlie", "purchase": 299.00, "date": "2024-01-16", "status": "completed"},
        {"id": 4, "name": "Diana", "purchase": 45.00, "date": "2024-01-16", "status": "failed"},
        {"id": 5, "name": "Eve", "purchase": 599.99, "date": "2024-01-17", "status": "completed"},
    ]
    print(f"[EXTRACT] Extracted {len(raw_data)} records")
    return raw_data

# ═══ TRANSFORM ═══
def transform_data(records):
    """Clean, validate, and enrich data"""
    transformed = []
    for record in records:
        # Filter: only completed transactions
        if record["status"] != "completed":
            print(f"  [SKIP] Order {record['id']} - status: {record['status']}")
            continue

        # Transform: enrich with computed fields
        transformed.append({
            "customer_id": record["id"],
            "customer_name": record["name"].upper(),
            "amount_usd": round(record["purchase"], 2),
            "tax_amount": round(record["purchase"] * 0.08, 2),
            "total_with_tax": round(record["purchase"] * 1.08, 2),
            "purchase_date": record["date"],
            "processed_at": datetime.now().isoformat(),
        })

    print(f"[TRANSFORM] {len(transformed)} records after filtering")
    return transformed

# ═══ LOAD ═══
def load_to_warehouse(data):
    """Simulate loading data to a warehouse"""
    print(f"[LOAD] Loading {len(data)} records to warehouse...")
    for row in data:
        print(f"  -> {row['customer_name']}: \${row['total_with_tax']}")
    print("[LOAD] Complete!")
    return len(data)

# ═══ RUN PIPELINE ═══
print("=" * 50)
print("ETL PIPELINE START")
print("=" * 50)

raw = extract_from_api()
clean = transform_data(raw)
count = load_to_warehouse(clean)

print("=" * 50)
print(f"Pipeline complete: {count} records processed")
print("=" * 50)`
      },
      {
        title: 'Data Validation Pipeline',
        language: 'python',
        code: `# Data Quality Validation Pipeline
from datetime import datetime

class DataValidator:
    def __init__(self):
        self.errors = []
        self.warnings = []

    def validate_not_null(self, record, fields):
        for field in fields:
            if field not in record or record[field] is None:
                self.errors.append(f"Missing required field: {field}")
                return False
        return True

    def validate_range(self, value, min_val, max_val, field_name):
        if not (min_val <= value <= max_val):
            self.errors.append(
                f"{field_name}={value} out of range [{min_val}, {max_val}]"
            )
            return False
        return True

    def validate_date_format(self, date_str, field_name):
        try:
            datetime.strptime(date_str, "%Y-%m-%d")
            return True
        except ValueError:
            self.errors.append(f"Invalid date format for {field_name}: {date_str}")
            return False

    def get_report(self):
        return {
            "valid": len(self.errors) == 0,
            "error_count": len(self.errors),
            "errors": self.errors,
            "warnings": self.warnings,
        }

# Sample data to validate
records = [
    {"id": 1, "name": "Alice", "age": 30, "salary": 75000, "hire_date": "2023-06-15"},
    {"id": 2, "name": None, "age": 25, "salary": 62000, "hire_date": "2024-01-20"},
    {"id": 3, "name": "Charlie", "age": 150, "salary": 85000, "hire_date": "2024-13-01"},
    {"id": 4, "name": "Diana", "age": 28, "salary": -5000, "hire_date": "2023-11-30"},
]

print("Data Quality Validation Report")
print("=" * 50)

valid_count = 0
for record in records:
    validator = DataValidator()
    validator.validate_not_null(record, ["id", "name", "age", "salary", "hire_date"])
    if record.get("age"):
        validator.validate_range(record["age"], 18, 120, "age")
    if record.get("salary"):
        validator.validate_range(record["salary"], 0, 1000000, "salary")
    if record.get("hire_date"):
        validator.validate_date_format(record["hire_date"], "hire_date")

    report = validator.get_report()
    status = "PASS" if report["valid"] else "FAIL"
    print(f"\\nRecord #{record['id']}: [{status}]")
    if not report["valid"]:
        for err in report["errors"]:
            print(f"  ERROR: {err}")
    else:
        valid_count += 1

print(f"\\n{'=' * 50}")
print(f"Results: {valid_count}/{len(records)} records passed validation")`
      }
    ],
    quiz: [
      {
        question: 'What does ETL stand for?',
        options: ['Extract, Transform, Load', 'Execute, Transfer, Log', 'Extract, Transfer, Link', 'Evaluate, Transform, Load'],
        correct: 0,
        explanation: 'ETL stands for Extract, Transform, Load — the three phases of moving data from source systems to a data warehouse.'
      },
      {
        question: 'Which approach loads raw data first and transforms it in the target system?',
        options: ['ETL', 'ELT', 'CDC', 'SCD'],
        correct: 1,
        explanation: 'ELT (Extract, Load, Transform) loads raw data into the target system first, then performs transformations using the computing power of the target (usually a cloud data warehouse like BigQuery or Snowflake).'
      },
      {
        question: 'Which processing type is best for real-time fraud detection?',
        options: ['Batch Processing', 'Stream Processing', 'Manual Processing', 'Offline Processing'],
        correct: 1,
        explanation: 'Stream processing handles data in real-time as it arrives, making it ideal for time-sensitive use cases like fraud detection where delays could mean financial losses.'
      },
      {
        question: 'Which tool is most commonly used for pipeline orchestration?',
        options: ['Apache Kafka', 'Apache Airflow', 'PostgreSQL', 'Redis'],
        correct: 1,
        explanation: 'Apache Airflow is the industry-standard tool for orchestrating data pipelines. It lets you define, schedule, and monitor workflows as DAGs (Directed Acyclic Graphs).'
      },
      {
        question: 'What is a "sink" in a data pipeline?',
        options: ['The source where data originates', 'The destination where processed data is stored', 'A data quality check', 'A scheduling mechanism'],
        correct: 1,
        explanation: 'A sink (or destination) is where the processed data ends up — such as a data warehouse, data lake, or analytics platform.'
      }
    ]
  },

  {
    id: 'data-warehousing',
    title: 'Data Warehousing & Modeling',
    icon: '🏗️',
    category: 'Data Engineering',
    level: 'intermediate',
    description: 'Understand data warehouse design, dimensional modeling, star schemas, and modern cloud warehouses.',
    content: {
      sections: [
        {
          title: 'What is a Data Warehouse?',
          body: `A **data warehouse** is a centralized repository optimized for analytical queries. Unlike transactional databases (OLTP), data warehouses (OLAP) are designed for complex queries across large datasets.

**Key Characteristics:**
- **Subject-oriented**: Organized around business subjects (sales, customers, products)
- **Integrated**: Combines data from multiple sources into a consistent format
- **Non-volatile**: Data is stable once loaded; historical data is retained
- **Time-variant**: Maintains historical snapshots for trend analysis

**Modern Cloud Warehouses:**
- **Google BigQuery**: Serverless, auto-scaling, SQL-based
- **Snowflake**: Multi-cloud, separation of storage and compute
- **Amazon Redshift**: Columnar storage, integrates with AWS ecosystem
- **Databricks Lakehouse**: Combines data lake flexibility with warehouse reliability`
        },
        {
          title: 'Dimensional Modeling',
          body: `**Dimensional modeling** organizes data into facts and dimensions, optimized for analytical queries.

**Fact Tables:**
- Contain measurable, quantitative data (metrics)
- Examples: sales amount, quantity sold, revenue, clicks
- Usually have foreign keys to dimension tables
- Can have millions/billions of rows

**Dimension Tables:**
- Contain descriptive attributes (context for facts)
- Examples: customer name, product category, store location, date
- Usually denormalized for query performance
- Relatively smaller than fact tables

**Schema Types:**
- **Star Schema**: Fact table in center, dimension tables around it (denormalized)
- **Snowflake Schema**: Normalized dimensions (dimensions reference sub-dimensions)
- **Galaxy Schema**: Multiple fact tables sharing dimension tables`
        },
        {
          title: 'Star Schema Architecture',
          diagram: `
          ┌─────────────┐
          │  dim_date    │
          │─────────────│
          │ date_key     │
          │ full_date    │
          │ day_of_week  │
          │ month        │
          │ quarter      │
          │ year         │
          └──────┬──────┘
                 │
┌──────────┐    │     ┌──────────────┐
│dim_product│    │     │ dim_customer  │
│──────────│    │     │──────────────│
│product_key│───┼─────│customer_key  │
│name       │   │     │name          │
│category   │   │     │email         │
│brand      │   │     │segment       │
│price      │   │     │city          │
└──────────┘   │     └──────────────┘
               │
        ┌──────┴──────────┐
        │  fact_sales      │
        │─────────────────│
        │ sale_id          │
        │ date_key (FK)    │
        │ product_key (FK) │
        │ customer_key (FK)│
        │ store_key (FK)   │
        │ quantity_sold    │
        │ revenue          │
        │ discount         │
        └──────┬──────────┘
               │
          ┌────┴────────┐
          │  dim_store   │
          │─────────────│
          │ store_key    │
          │ store_name   │
          │ city         │
          │ state        │
          │ region       │
          └─────────────┘`
        },
        {
          title: 'Slowly Changing Dimensions (SCD)',
          body: `SCDs handle changes to dimension attributes over time.

**SCD Type 1 — Overwrite:**
Simply overwrite the old value. No history is maintained.
- Use when: Historical values don't matter (e.g., fixing typos)

**SCD Type 2 — Add New Row:**
Create a new row for each change with validity dates.
- Use when: Full history is needed (e.g., customer address changes)
- Adds: effective_date, end_date, is_current columns

**SCD Type 3 — Add New Column:**
Keep both old and new values in separate columns.
- Use when: Only the previous value matters (e.g., previous_category)

**SCD Type 2 is the most commonly used** in practice because it preserves complete history while maintaining query simplicity.`
        }
      ],
      resources: [
        { title: 'The Data Warehouse Toolkit (Kimball)', url: 'https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/books/', desc: 'The definitive book on dimensional modeling by Ralph Kimball' },
        { title: 'Google BigQuery Documentation', url: 'https://cloud.google.com/bigquery/docs', desc: 'Complete guide to Google BigQuery' },
        { title: 'Snowflake University (Free)', url: 'https://learn.snowflake.com/', desc: 'Free hands-on courses for Snowflake' },
        { title: 'dbt Best Practices', url: 'https://docs.getdbt.com/best-practices', desc: 'Modern data modeling best practices with dbt' }
      ]
    },
    codeSnippets: [
      {
        title: 'Star Schema DDL in SQL',
        language: 'sql',
        code: `-- ═══ STAR SCHEMA: E-Commerce Data Warehouse ═══

-- Dimension: Date
-- CREATE TABLE dim_date (
--   date_key      INT PRIMARY KEY,
--   full_date     DATE,
--   day_name      VARCHAR(10),
--   month_name    VARCHAR(10),
--   quarter       INT,
--   year          INT
-- );

-- Simulating the schema in Python for demonstration
schema = {
    "dim_date": ["date_key", "full_date", "day_name", "month_name", "quarter", "year"],
    "dim_product": ["product_key", "product_name", "category", "brand", "unit_price"],
    "dim_customer": ["customer_key", "name", "email", "segment", "city", "state"],
    "dim_store": ["store_key", "store_name", "city", "state", "region"],
    "fact_sales": [
        "sale_id", "date_key(FK)", "product_key(FK)",
        "customer_key(FK)", "store_key(FK)",
        "quantity", "revenue", "discount", "net_revenue"
    ]
}

print("Star Schema Design")
print("=" * 55)
for table, columns in schema.items():
    table_type = "FACT" if table.startswith("fact") else "DIMENSION"
    print(f"\\n[{table_type}] {table}")
    print("-" * 40)
    for col in columns:
        marker = "  *" if "(FK)" in col else "   "
        print(f"{marker} {col}")

# Sample analytical queries this schema supports:
queries = [
    "Total revenue by product category per quarter",
    "Top 10 customers by lifetime value",
    "Sales trends by store region over time",
    "Average discount rate by customer segment",
    "Month-over-month revenue growth by brand",
]
print("\\n\\nSample Analytical Queries:")
print("=" * 55)
for i, q in enumerate(queries, 1):
    print(f"  {i}. {q}")`
      },
      {
        title: 'SCD Type 2 Implementation',
        language: 'python',
        code: `# SCD Type 2: Slowly Changing Dimension Implementation
from datetime import date, timedelta

class SCDType2Manager:
    def __init__(self):
        self.dimension_table = []
        self.surrogate_key = 0

    def _next_key(self):
        self.surrogate_key += 1
        return self.surrogate_key

    def insert_new(self, natural_key, attributes, effective_date):
        """Insert a brand new dimension record"""
        record = {
            "surrogate_key": self._next_key(),
            "natural_key": natural_key,
            **attributes,
            "effective_date": effective_date,
            "end_date": date(9999, 12, 31),
            "is_current": True
        }
        self.dimension_table.append(record)
        print(f"  [INSERT] New record for {natural_key}")

    def update_scd2(self, natural_key, new_attributes, change_date):
        """Apply SCD Type 2 change - expire old, insert new"""
        # Find current record
        current = None
        for record in self.dimension_table:
            if record["natural_key"] == natural_key and record["is_current"]:
                current = record
                break

        if not current:
            print(f"  [ERROR] No current record for {natural_key}")
            return

        # Expire old record
        current["end_date"] = change_date - timedelta(days=1)
        current["is_current"] = False
        print(f"  [EXPIRE] Old record for {natural_key}")

        # Insert new version
        self.insert_new(natural_key, new_attributes, change_date)

    def display(self):
        print(f"{'SK':<4} {'ID':<8} {'Name':<12} {'City':<12} {'Effective':<12} {'End':<12} {'Current'}")
        print("-" * 75)
        for r in self.dimension_table:
            print(f"{r['surrogate_key']:<4} {r['natural_key']:<8} {r['name']:<12} {r['city']:<12} {str(r['effective_date']):<12} {str(r['end_date']):<12} {r['is_current']}")


# Demo
scd = SCDType2Manager()

print("Step 1: Initial Load")
print("=" * 75)
scd.insert_new("C001", {"name": "Alice", "city": "New York"}, date(2024, 1, 1))
scd.insert_new("C002", {"name": "Bob", "city": "Chicago"}, date(2024, 1, 1))
scd.display()

print("\\nStep 2: Alice moves to San Francisco")
print("=" * 75)
scd.update_scd2("C001", {"name": "Alice", "city": "San Francisco"}, date(2024, 6, 15))
scd.display()

print("\\nStep 3: Alice moves to Seattle")
print("=" * 75)
scd.update_scd2("C001", {"name": "Alice", "city": "Seattle"}, date(2024, 11, 1))
scd.display()

print("\\nNotice: Alice has 3 rows showing her full address history!")`
      }
    ],
    quiz: [
      {
        question: 'What is the primary purpose of a data warehouse?',
        options: ['Transaction processing', 'Analytical queries and reporting', 'File storage', 'Application hosting'],
        correct: 1,
        explanation: 'Data warehouses are optimized for OLAP (Online Analytical Processing) — running complex queries across large datasets for business intelligence and reporting.'
      },
      {
        question: 'In a star schema, which table contains measurable business metrics?',
        options: ['Dimension table', 'Fact table', 'Bridge table', 'Staging table'],
        correct: 1,
        explanation: 'Fact tables contain quantitative, measurable data (metrics) like revenue, quantity, and counts. They sit at the center of a star schema and reference dimension tables.'
      },
      {
        question: 'Which SCD type creates a new row for each change while preserving history?',
        options: ['SCD Type 0', 'SCD Type 1', 'SCD Type 2', 'SCD Type 3'],
        correct: 2,
        explanation: 'SCD Type 2 adds a new row whenever an attribute changes, with effective_date and end_date columns to track the validity period of each version.'
      },
      {
        question: 'What is the main advantage of cloud data warehouses like Snowflake?',
        options: ['They are always free', 'Separation of storage and compute', 'They only support SQL', 'They require on-premises hardware'],
        correct: 1,
        explanation: 'Cloud warehouses like Snowflake separate storage from compute, allowing you to scale each independently — you can store petabytes cheaply while only paying for compute when running queries.'
      },
      {
        question: 'Which schema type has fully normalized dimension tables?',
        options: ['Star Schema', 'Snowflake Schema', 'Galaxy Schema', 'Flat Schema'],
        correct: 1,
        explanation: 'A Snowflake Schema normalizes dimension tables into sub-dimensions (e.g., a product dimension references a separate category dimension), reducing redundancy but requiring more joins.'
      }
    ]
  },

  {
    id: 'apache-spark',
    title: 'Apache Spark & Big Data',
    icon: '⚡',
    category: 'Data Engineering',
    level: 'intermediate',
    description: 'Master distributed data processing with Apache Spark, RDDs, DataFrames, and Spark SQL.',
    content: {
      sections: [
        {
          title: 'What is Apache Spark?',
          body: `**Apache Spark** is a unified analytics engine for large-scale data processing. It provides an interface for programming entire clusters with implicit data parallelism and fault tolerance.

**Why Spark?**
- **Speed**: 100x faster than Hadoop MapReduce (in-memory processing)
- **Ease of Use**: High-level APIs in Python, Scala, Java, R
- **Unified**: Batch, streaming, ML, and graph processing in one framework
- **Scalability**: Process petabytes across thousands of nodes

**Spark Components:**
- **Spark Core**: Base engine with RDD API
- **Spark SQL**: Structured data processing with SQL
- **Spark Streaming**: Real-time stream processing
- **MLlib**: Machine learning library
- **GraphX**: Graph processing`
        },
        {
          title: 'Spark Architecture',
          diagram: `
┌──────────────────────────────────────────────────┐
│                   DRIVER PROGRAM                  │
│  ┌──────────────────────────────────────────┐    │
│  │            SparkContext /                  │    │
│  │            SparkSession                   │    │
│  └──────────────────┬───────────────────────┘    │
└─────────────────────┼────────────────────────────┘
                      │
              ┌───────┴───────┐
              │ CLUSTER       │
              │ MANAGER       │
              │ (YARN/Mesos/  │
              │  Kubernetes)  │
              └───────┬───────┘
                      │
        ┌─────────────┼─────────────┐
        │             │             │
   ┌────┴────┐  ┌────┴────┐  ┌────┴────┐
   │ EXECUTOR │  │ EXECUTOR │  │ EXECUTOR │
   │ (Worker) │  │ (Worker) │  │ (Worker) │
   │          │  │          │  │          │
   │ Task Task│  │ Task Task│  │ Task Task│
   │ Cache    │  │ Cache    │  │ Cache    │
   └─────────┘  └─────────┘  └─────────┘`
        },
        {
          title: 'RDDs, DataFrames, and Datasets',
          body: `**RDD (Resilient Distributed Dataset):**
- Low-level abstraction, the foundation of Spark
- Immutable, distributed collection of objects
- Supports two types of operations: Transformations (lazy) and Actions (eager)

**DataFrame:**
- Distributed collection of data organized into named columns
- Like a table in a database or a pandas DataFrame
- Optimized with Catalyst query optimizer
- **This is what you should use 95% of the time**

**Dataset (Scala/Java only):**
- Type-safe version of DataFrame
- Combines benefits of RDDs (type safety) and DataFrames (optimization)

**Transformations vs Actions:**
- Transformations are **lazy** — they define a computation but don't execute it
  - Examples: map, filter, join, groupBy, select, withColumn
- Actions are **eager** — they trigger execution and return results
  - Examples: show, count, collect, write, first`
        }
      ],
      resources: [
        { title: 'Apache Spark Official Docs', url: 'https://spark.apache.org/docs/latest/', desc: 'Complete Spark documentation with examples' },
        { title: 'Learning Spark (2nd Edition)', url: 'https://www.oreilly.com/library/view/learning-spark-2nd/9781492050032/', desc: 'Comprehensive book on Spark 3.x' },
        { title: 'Databricks Academy (Free)', url: 'https://www.databricks.com/learn', desc: 'Free Spark and Databricks courses' },
        { title: 'PySpark Tutorial', url: 'https://spark.apache.org/docs/latest/api/python/getting_started/index.html', desc: 'Official PySpark getting started guide' }
      ]
    },
    codeSnippets: [
      {
        title: 'PySpark DataFrame Operations (Simulated)',
        language: 'python',
        code: `# Simulating PySpark DataFrame operations
# In production, you'd use: from pyspark.sql import SparkSession

class SimpleDataFrame:
    """Simplified Spark DataFrame simulator for learning"""

    def __init__(self, data, columns):
        self.data = data
        self.columns = columns

    def show(self, n=5):
        widths = [max(len(str(c)), max(len(str(r[i])) for r in self.data))
                  for i, c in enumerate(self.columns)]
        header = " | ".join(c.ljust(w) for c, w in zip(self.columns, widths))
        print(header)
        print("-" * len(header))
        for row in self.data[:n]:
            print(" | ".join(str(v).ljust(w) for v, w in zip(row, widths)))
        print(f"\\nShowing {min(n, len(self.data))} of {len(self.data)} rows")

    def select(self, *cols):
        indices = [self.columns.index(c) for c in cols]
        new_data = [[row[i] for i in indices] for row in self.data]
        return SimpleDataFrame(new_data, list(cols))

    def filter(self, col, op, value):
        idx = self.columns.index(col)
        ops = {
            ">": lambda a, b: a > b,
            "<": lambda a, b: a < b,
            "==": lambda a, b: a == b,
            ">=": lambda a, b: a >= b,
        }
        new_data = [r for r in self.data if ops[op](r[idx], value)]
        return SimpleDataFrame(new_data, self.columns)

    def groupby_sum(self, group_col, sum_col):
        gi = self.columns.index(group_col)
        si = self.columns.index(sum_col)
        groups = {}
        for row in self.data:
            key = row[gi]
            groups[key] = groups.get(key, 0) + row[si]
        new_data = [[k, round(v, 2)] for k, v in groups.items()]
        return SimpleDataFrame(new_data, [group_col, f"sum({sum_col})"])

    def count(self):
        return len(self.data)

# ═══ Create DataFrame ═══
print("═══ Creating Spark DataFrame ═══")
data = [
    ["Alice", "Engineering", 95000, 5],
    ["Bob", "Marketing", 72000, 3],
    ["Charlie", "Engineering", 110000, 8],
    ["Diana", "Marketing", 68000, 2],
    ["Eve", "Engineering", 125000, 10],
    ["Frank", "Sales", 82000, 4],
    ["Grace", "Sales", 91000, 6],
]
df = SimpleDataFrame(data, ["name", "department", "salary", "years"])
df.show()

# ═══ Select columns ═══
print("\\n═══ SELECT name, salary ═══")
df.select("name", "salary").show()

# ═══ Filter ═══
print("\\n═══ WHERE salary > 85000 ═══")
df.filter("salary", ">", 85000).show()

# ═══ GroupBy + Aggregation ═══
print("\\n═══ GROUP BY department SUM(salary) ═══")
df.groupby_sum("department", "salary").show()

# ═══ Chained operations ═══
print("\\n═══ Engineering dept, salary > 100k ═══")
result = df.filter("department", "==", "Engineering").filter("salary", ">", 100000)
result.show()
print(f"\\nCount: {result.count()} records")`
      },
      {
        title: 'Spark SQL Query Example',
        language: 'python',
        code: `# Simulating Spark SQL operations

class SparkSQLSimulator:
    def __init__(self):
        self.tables = {}

    def create_table(self, name, data, columns):
        self.tables[name] = {"data": data, "columns": columns}
        print(f"Table '{name}' created with {len(data)} rows")

    def sql(self, query_desc, table, operations):
        """Simulate SQL operations"""
        t = self.tables[table]
        result_data = list(t["data"])
        result_cols = list(t["columns"])

        for op in operations:
            if op["type"] == "filter":
                idx = result_cols.index(op["col"])
                result_data = [r for r in result_data if op["fn"](r[idx])]
            elif op["type"] == "sort":
                idx = result_cols.index(op["col"])
                result_data.sort(key=lambda r: r[idx], reverse=op.get("desc", False))
            elif op["type"] == "limit":
                result_data = result_data[:op["n"]]

        return result_data, result_cols

    def display(self, data, columns):
        widths = [max(len(str(c)), max((len(str(r[i])) for r in data), default=0))
                  for i, c in enumerate(columns)]
        header = " | ".join(c.ljust(w) for c, w in zip(columns, widths))
        print(header)
        print("-" * len(header))
        for row in data:
            print(" | ".join(str(v).ljust(w) for v, w in zip(row, widths)))

spark = SparkSQLSimulator()

# Create tables
sales_data = [
    [1, "2024-01-15", "P001", 5, 29.99],
    [2, "2024-01-15", "P002", 2, 99.50],
    [3, "2024-01-16", "P001", 3, 29.99],
    [4, "2024-01-16", "P003", 1, 249.00],
    [5, "2024-01-17", "P002", 4, 99.50],
    [6, "2024-01-17", "P001", 8, 29.99],
    [7, "2024-01-18", "P003", 2, 249.00],
]
spark.create_table("sales", sales_data, ["id", "date", "product_id", "quantity", "unit_price"])

products_data = [
    ["P001", "Widget A", "Electronics"],
    ["P002", "Widget B", "Electronics"],
    ["P003", "Gadget X", "Premium"],
]
spark.create_table("products", products_data, ["product_id", "name", "category"])

# Query 1: High-value sales
print("\\n═══ Query: Sales with quantity > 3, sorted by quantity DESC ═══")
print("SQL: SELECT * FROM sales WHERE quantity > 3 ORDER BY quantity DESC")
data, cols = spark.sql("high value", "sales", [
    {"type": "filter", "col": "quantity", "fn": lambda x: x > 3},
    {"type": "sort", "col": "quantity", "desc": True}
])
spark.display(data, cols)

# Query 2: Revenue calculation
print("\\n═══ Revenue by Product ═══")
print("SQL: SELECT product_id, SUM(quantity * unit_price) as revenue FROM sales GROUP BY product_id")
revenue = {}
for row in sales_data:
    pid = row[2]
    rev = row[3] * row[4]
    revenue[pid] = revenue.get(pid, 0) + rev

for pid, rev in sorted(revenue.items()):
    product_name = next(p[1] for p in products_data if p[0] == pid)
    print(f"  {pid} ({product_name}): \${rev:,.2f}")

print(f"\\n  Total Revenue: \${sum(revenue.values()):,.2f}")`
      }
    ],
    quiz: [
      {
        question: 'What makes Spark faster than Hadoop MapReduce?',
        options: ['It uses more disk I/O', 'In-memory processing', 'It runs on a single machine', 'It uses Python only'],
        correct: 1,
        explanation: 'Spark processes data in-memory (RAM) rather than writing intermediate results to disk like MapReduce, making it up to 100x faster for iterative algorithms.'
      },
      {
        question: 'What is the difference between a transformation and an action in Spark?',
        options: ['Transformations are eager, actions are lazy', 'Transformations are lazy, actions trigger execution', 'They are the same thing', 'Transformations write data, actions read data'],
        correct: 1,
        explanation: 'Transformations (like map, filter, join) are lazy — they build up a computation plan (DAG). Actions (like count, show, collect) trigger actual execution of that plan.'
      },
      {
        question: 'Which Spark abstraction should you use for most data processing tasks?',
        options: ['RDD', 'DataFrame', 'Array', 'List'],
        correct: 1,
        explanation: 'DataFrames are the recommended abstraction for most tasks. They provide a higher-level API, benefit from the Catalyst optimizer, and are easier to use than low-level RDDs.'
      },
      {
        question: 'Which component manages resource allocation in a Spark cluster?',
        options: ['Driver Program', 'Executor', 'Cluster Manager (YARN/K8s)', 'SparkContext'],
        correct: 2,
        explanation: 'The Cluster Manager (YARN, Mesos, or Kubernetes) is responsible for allocating resources (CPU, memory) to Spark applications across the cluster.'
      }
    ]
  },

  {
    id: 'kafka-streaming',
    title: 'Apache Kafka & Streaming',
    icon: '📡',
    category: 'Data Engineering',
    level: 'intermediate',
    description: 'Learn real-time data streaming with Apache Kafka — topics, producers, consumers, and stream processing.',
    content: {
      sections: [
        {
          title: 'What is Apache Kafka?',
          body: `**Apache Kafka** is a distributed event streaming platform used for building real-time data pipelines and streaming applications.

**Why Kafka?**
- Handles **millions of events per second**
- **Durable**: Messages are persisted to disk and replicated
- **Scalable**: Horizontally scales across hundreds of brokers
- **Real-time**: Sub-millisecond latency for event delivery

**Core Use Cases:**
- Event sourcing and event-driven architectures
- Real-time analytics and monitoring
- Log aggregation across microservices
- Change Data Capture (CDC) from databases
- Streaming ETL pipelines`
        },
        {
          title: 'Kafka Architecture',
          diagram: `
  PRODUCERS                    KAFKA CLUSTER                    CONSUMERS
┌──────────┐           ┌──────────────────────┐           ┌──────────┐
│ App / API │──────────>│  Topic: user-events  │──────────>│ Analytics│
└──────────┘           │  ┌────┬────┬────┐    │           └──────────┘
                       │  │ P0 │ P1 │ P2 │    │
┌──────────┐           │  └────┴────┴────┘    │           ┌──────────┐
│ Database │──────────>│                      │──────────>│  Search  │
│   CDC    │           │  Topic: orders       │           │  Index   │
└──────────┘           │  ┌────┬────┐         │           └──────────┘
                       │  │ P0 │ P1 │         │
┌──────────┐           │  └────┴────┘         │           ┌──────────┐
│   IoT    │──────────>│                      │──────────>│   ML     │
│ Sensors  │           │  Topic: metrics      │           │ Pipeline │
└──────────┘           │  ┌────┬────┬────┐    │           └──────────┘
                       │  │ P0 │ P1 │ P2 │    │
                       └──────────────────────┘

  P = Partition (parallel unit of a topic)
  Each partition is an ordered, immutable log`
        },
        {
          title: 'Key Concepts',
          body: `**Topic**: A category/feed name to which records are published. Think of it as a database table.

**Partition**: Topics are split into partitions for parallelism. Each partition is an ordered, immutable sequence of records.

**Producer**: Publishes messages to topics. Messages can be sent with a key to ensure ordering within a partition.

**Consumer**: Reads messages from topics. Consumers belong to consumer groups for load balancing.

**Consumer Group**: A group of consumers that cooperatively consume a topic. Each partition is assigned to exactly one consumer in the group.

**Offset**: A sequential ID for each message within a partition. Consumers track their position using offsets.

**Broker**: A Kafka server that stores data and serves clients. A cluster has multiple brokers.

**Replication**: Each partition is replicated across multiple brokers for fault tolerance.`
        }
      ],
      resources: [
        { title: 'Apache Kafka Documentation', url: 'https://kafka.apache.org/documentation/', desc: 'Official Kafka docs — comprehensive and well-written' },
        { title: 'Confluent Developer (Free)', url: 'https://developer.confluent.io/', desc: 'Free tutorials, courses, and examples from the Kafka company' },
        { title: 'Designing Event-Driven Systems', url: 'https://www.confluent.io/designing-event-driven-systems/', desc: 'Free e-book on event-driven architecture with Kafka' },
        { title: 'Kafka: The Definitive Guide', url: 'https://www.oreilly.com/library/view/kafka-the-definitive/9781492043072/', desc: 'Comprehensive Kafka book by Confluent engineers' }
      ]
    },
    codeSnippets: [
      {
        title: 'Kafka Producer & Consumer Simulation',
        language: 'python',
        code: `# Kafka Producer-Consumer Simulation
import time
import json
from collections import defaultdict
import random

class KafkaTopic:
    def __init__(self, name, num_partitions=3):
        self.name = name
        self.num_partitions = num_partitions
        self.partitions = {i: [] for i in range(num_partitions)}
        self.offsets = defaultdict(int)

    def get_partition(self, key):
        """Hash-based partition assignment"""
        return hash(key) % self.num_partitions

    def append(self, partition, message):
        offset = len(self.partitions[partition])
        self.partitions[partition].append({
            "offset": offset,
            "timestamp": time.time(),
            "value": message
        })
        return offset

class KafkaProducer:
    def __init__(self):
        self.sent_count = 0

    def send(self, topic, key, value):
        partition = topic.get_partition(key)
        offset = topic.append(partition, value)
        self.sent_count += 1
        print(f"  [PRODUCED] topic={topic.name} partition={partition} offset={offset} key={key}")
        return partition, offset

class KafkaConsumer:
    def __init__(self, group_id, topic):
        self.group_id = group_id
        self.topic = topic
        self.position = {p: 0 for p in topic.partitions}

    def poll(self, partition, max_records=10):
        messages = []
        start = self.position[partition]
        records = self.topic.partitions[partition][start:start + max_records]
        for record in records:
            messages.append(record)
            self.position[partition] += 1
        return messages

# ═══ DEMO ═══
print("═══ Apache Kafka Simulation ═══\\n")

# Create topic
topic = KafkaTopic("user-events", num_partitions=3)
print(f"Created topic: {topic.name} with {topic.num_partitions} partitions\\n")

# Produce events
producer = KafkaProducer()
events = [
    ("user-101", {"event": "login", "page": "/home"}),
    ("user-102", {"event": "click", "page": "/products"}),
    ("user-101", {"event": "purchase", "amount": 59.99}),
    ("user-103", {"event": "login", "page": "/home"}),
    ("user-102", {"event": "logout", "page": "/home"}),
    ("user-101", {"event": "click", "page": "/checkout"}),
]

print("--- Producing Events ---")
for key, value in events:
    producer.send(topic, key, value)

# Show partition distribution
print(f"\\n--- Partition Distribution ---")
for p_id, records in topic.partitions.items():
    print(f"  Partition {p_id}: {len(records)} messages")

# Consume events
print(f"\\n--- Consuming Events (group: analytics) ---")
consumer = KafkaConsumer("analytics", topic)
for p_id in range(topic.num_partitions):
    messages = consumer.poll(p_id)
    if messages:
        print(f"\\n  Partition {p_id}:")
        for msg in messages:
            print(f"    offset={msg['offset']} | {json.dumps(msg['value'])}")

print(f"\\nTotal produced: {producer.sent_count} events")
print("Notice: Same user key always goes to the same partition (ordering guarantee!)")`
      }
    ],
    quiz: [
      {
        question: 'What is a Kafka topic?',
        options: ['A database table', 'A category to which records are published', 'A consumer group', 'A type of broker'],
        correct: 1,
        explanation: 'A Kafka topic is a category or feed name to which producers publish messages and from which consumers read. It is similar to a table in a database but optimized for streaming.'
      },
      {
        question: 'Why are Kafka topics divided into partitions?',
        options: ['For security', 'For parallelism and scalability', 'To reduce storage', 'For backwards compatibility'],
        correct: 1,
        explanation: 'Partitions enable parallelism — multiple consumers can read from different partitions simultaneously, and data can be distributed across multiple brokers for scalability.'
      },
      {
        question: 'How does Kafka ensure message ordering?',
        options: ['Global ordering across all partitions', 'Ordering within a single partition', 'Random ordering', 'Alphabetical ordering'],
        correct: 1,
        explanation: 'Kafka guarantees ordering only within a single partition. Messages with the same key go to the same partition, ensuring related events are processed in order.'
      },
      {
        question: 'What is a consumer group in Kafka?',
        options: ['A set of topics', 'A group of consumers that cooperatively consume a topic', 'A type of partition', 'A backup mechanism'],
        correct: 1,
        explanation: 'A consumer group is a set of consumers that work together to consume messages from a topic. Each partition is assigned to exactly one consumer in the group, enabling load balancing.'
      }
    ]
  },

  // ═══════════════════════════════════════════
  //  SECTION 2: AI ARCHITECTURE
  // ═══════════════════════════════════════════
  {
    id: 'ai-architecture-overview',
    title: 'AI Architecture: Complete Overview',
    icon: '🧠',
    category: 'AI Architecture',
    level: 'beginner',
    description: 'Step-by-step understanding of how AI systems are designed — from data to deployment.',
    content: {
      sections: [
        {
          title: 'Step 1: Understanding the AI Architecture Stack',
          body: `AI systems are built in layers, each serving a specific purpose. Here's the complete stack from bottom to top:

**Layer 1 — Infrastructure Layer:**
- Hardware: GPUs (NVIDIA A100/H100), TPUs, cloud instances
- Storage: Distributed file systems, object storage (S3, GCS)
- Compute: Kubernetes clusters, serverless functions

**Layer 2 — Data Layer:**
- Data Collection: APIs, web scraping, sensors, databases
- Data Storage: Data lakes, data warehouses, feature stores
- Data Processing: ETL/ELT pipelines, batch and stream processing

**Layer 3 — Model Layer:**
- Model Training: Training algorithms, hyperparameter tuning
- Model Architecture: Neural networks, transformers, CNNs, RNNs
- Model Registry: Versioning and storing trained models

**Layer 4 — Serving Layer:**
- Model Deployment: REST APIs, gRPC, edge deployment
- Inference Engine: TensorFlow Serving, TorchServe, Triton
- Scaling: Auto-scaling, load balancing, A/B testing

**Layer 5 — Application Layer:**
- User Interface: Web apps, mobile apps, chatbots
- Integration: CRM, analytics tools, business workflows
- Monitoring: Model performance, data drift, business metrics`
        },
        {
          title: 'Complete AI Architecture Diagram',
          diagram: `
┌─────────────────────────────────────────────────────────────┐
│                    APPLICATION LAYER                         │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │  Web App  │  │ Mobile   │  │ Chatbot  │  │  API     │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
├─────────────────────────────────────────────────────────────┤
│                    SERVING LAYER                             │
│  ┌──────────────┐  ┌──────────────┐  ┌────────────────┐   │
│  │ Model Server  │  │ A/B Testing  │  │ Auto-Scaling   │   │
│  │ (TF Serving)  │  │ Framework    │  │ (Kubernetes)   │   │
│  └──────────────┘  └──────────────┘  └────────────────┘   │
├─────────────────────────────────────────────────────────────┤
│                    MODEL LAYER                               │
│  ┌──────────┐  ┌──────────────┐  ┌────────────────────┐   │
│  │ Training  │  │ Model        │  │ Experiment         │   │
│  │ Pipeline  │  │ Registry     │  │ Tracking (MLflow)  │   │
│  └──────────┘  └──────────────┘  └────────────────────┘   │
├─────────────────────────────────────────────────────────────┤
│                    DATA LAYER                                │
│  ┌──────────┐  ┌──────────────┐  ┌────────────────────┐   │
│  │ Feature   │  │ Data         │  │ Data Pipeline      │   │
│  │ Store     │  │ Lake/WH      │  │ (Airflow/Spark)    │   │
│  └──────────┘  └──────────────┘  └────────────────────┘   │
├─────────────────────────────────────────────────────────────┤
│                    INFRASTRUCTURE LAYER                      │
│  ┌──────────┐  ┌──────────────┐  ┌────────────────────┐   │
│  │ GPU/TPU  │  │ Object       │  │ Container          │   │
│  │ Cluster  │  │ Storage(S3)  │  │ Orchestration(K8s) │   │
│  └──────────┘  └──────────────┘  └────────────────────┘   │
└─────────────────────────────────────────────────────────────┘`
        },
        {
          title: 'Step 2: Data Collection & Preparation',
          body: `**The foundation of any AI system is data.** Without quality data, even the best models will fail.

**Data Sources:**
- Structured: Databases (PostgreSQL, MySQL), spreadsheets
- Semi-structured: JSON, XML, logs
- Unstructured: Images, text, audio, video

**Data Preparation Pipeline:**
1. **Collection**: Gather data from multiple sources
2. **Cleaning**: Handle missing values, remove duplicates, fix errors
3. **Transformation**: Normalize, encode categorical variables, scale features
4. **Feature Engineering**: Create new meaningful features from raw data
5. **Splitting**: Train/validation/test sets (typically 70/15/15)
6. **Storage**: Store processed data in feature stores for reuse

**Feature Store**: A centralized repository that standardizes the definition, storage, and access of features for ML. Examples: Feast, Tecton, Hopsworks.`
        },
        {
          title: 'Step 3: Model Training & Selection',
          body: `**Types of ML Models:**

**Supervised Learning** (labeled data):
- Classification: Spam detection, image recognition
- Regression: Price prediction, demand forecasting

**Unsupervised Learning** (unlabeled data):
- Clustering: Customer segmentation, anomaly detection
- Dimensionality Reduction: PCA, t-SNE

**Deep Learning Architectures:**
- **CNN (Convolutional Neural Networks)**: Image/video processing
- **RNN/LSTM**: Sequential data (time series, text)
- **Transformers**: NLP, LLMs (GPT, BERT, Claude)
- **GANs**: Image generation, data augmentation

**Training Process:**
1. Choose architecture based on problem type
2. Define loss function and optimizer
3. Train on training set, validate on validation set
4. Tune hyperparameters (learning rate, batch size, epochs)
5. Evaluate on held-out test set
6. Track experiments with MLflow/Weights & Biases`
        },
        {
          title: 'Step 4: Model Deployment (MLOps)',
          body: `**MLOps** is the practice of deploying and maintaining ML models in production reliably and efficiently.

**Deployment Patterns:**
- **Real-time serving**: REST API/gRPC endpoints for low-latency predictions
- **Batch prediction**: Periodic bulk predictions (e.g., nightly recommendations)
- **Edge deployment**: Running models on devices (mobile, IoT)
- **Streaming**: Processing predictions on real-time data streams

**MLOps Pipeline:**
1. **Version Control**: Git for code, DVC for data, MLflow for models
2. **CI/CD**: Automated testing, training, and deployment
3. **Monitoring**: Track model accuracy, latency, data drift
4. **Retraining**: Automated retraining when performance degrades
5. **Rollback**: Quick rollback to previous model version

**Key Tools:**
- MLflow: Experiment tracking, model registry
- Kubeflow: ML workflows on Kubernetes
- Seldon Core / BentoML: Model serving
- Evidently AI: Model monitoring and drift detection`
        },
        {
          title: 'Step 5: LLM Architecture (Transformers)',
          body: `**The Transformer architecture** (introduced in "Attention is All You Need", 2017) revolutionized AI.

**Key Innovation — Self-Attention Mechanism:**
Instead of processing tokens sequentially (like RNNs), transformers process all tokens in parallel and learn which tokens to "attend to" for each prediction.

**Transformer Components:**
1. **Tokenizer**: Converts text to numerical tokens
2. **Embedding Layer**: Maps tokens to dense vectors
3. **Positional Encoding**: Adds position information
4. **Multi-Head Self-Attention**: Learns relationships between all tokens
5. **Feed-Forward Networks**: Processes attention outputs
6. **Layer Normalization**: Stabilizes training
7. **Output Layer**: Generates predictions

**Scaling Laws:**
- More parameters → better performance (GPT-3: 175B, GPT-4: ~1.8T)
- More data → better performance
- More compute → better performance
- But: diminishing returns at extreme scales

**Modern LLM Training:**
- Pre-training: Learn language patterns from massive text corpora
- Fine-tuning: Adapt to specific tasks with labeled data
- RLHF: Reinforce from Human Feedback for alignment
- RAG: Retrieval-Augmented Generation for factual accuracy`
        }
      ],
      resources: [
        { title: 'Attention Is All You Need (Paper)', url: 'https://arxiv.org/abs/1706.03762', desc: 'The original Transformer paper that changed everything' },
        { title: 'Stanford CS229 Machine Learning', url: 'https://cs229.stanford.edu/', desc: 'Andrew Ng\'s famous ML course materials' },
        { title: 'Fast.ai (Free)', url: 'https://www.fast.ai/', desc: 'Practical deep learning course — top down approach' },
        { title: 'MLOps.community', url: 'https://mlops.community/', desc: 'Community resources for MLOps best practices' },
        { title: 'Hugging Face Course (Free)', url: 'https://huggingface.co/learn', desc: 'Free NLP and transformer courses' },
        { title: 'Made With ML', url: 'https://madewithml.com/', desc: 'Free MLOps course covering the full lifecycle' }
      ]
    },
    codeSnippets: [
      {
        title: 'Neural Network from Scratch',
        language: 'python',
        code: `# Simple Neural Network from Scratch
import math
import random

random.seed(42)

def sigmoid(x):
    return 1 / (1 + math.exp(-max(-500, min(500, x))))

def sigmoid_derivative(x):
    return x * (1 - x)

class NeuralNetwork:
    def __init__(self, input_size, hidden_size, output_size):
        # Initialize weights randomly
        self.weights_ih = [[random.uniform(-1, 1) for _ in range(input_size)]
                           for _ in range(hidden_size)]
        self.weights_ho = [[random.uniform(-1, 1) for _ in range(hidden_size)]
                           for _ in range(output_size)]
        self.bias_h = [random.uniform(-1, 1) for _ in range(hidden_size)]
        self.bias_o = [random.uniform(-1, 1) for _ in range(output_size)]
        self.lr = 0.5

    def forward(self, inputs):
        # Hidden layer
        self.hidden = []
        for i in range(len(self.weights_ih)):
            total = sum(inputs[j] * self.weights_ih[i][j] for j in range(len(inputs)))
            self.hidden.append(sigmoid(total + self.bias_h[i]))

        # Output layer
        self.output = []
        for i in range(len(self.weights_ho)):
            total = sum(self.hidden[j] * self.weights_ho[i][j] for j in range(len(self.hidden)))
            self.output.append(sigmoid(total + self.bias_o[i]))

        return self.output

    def train(self, inputs, targets):
        self.forward(inputs)

        # Output error
        output_errors = [targets[i] - self.output[i] for i in range(len(targets))]
        output_deltas = [output_errors[i] * sigmoid_derivative(self.output[i])
                         for i in range(len(self.output))]

        # Hidden error
        hidden_errors = []
        for i in range(len(self.hidden)):
            error = sum(output_deltas[j] * self.weights_ho[j][i]
                        for j in range(len(output_deltas)))
            hidden_errors.append(error)
        hidden_deltas = [hidden_errors[i] * sigmoid_derivative(self.hidden[i])
                         for i in range(len(self.hidden))]

        # Update weights
        for i in range(len(self.weights_ho)):
            for j in range(len(self.hidden)):
                self.weights_ho[i][j] += self.lr * output_deltas[i] * self.hidden[j]
            self.bias_o[i] += self.lr * output_deltas[i]

        for i in range(len(self.weights_ih)):
            for j in range(len(inputs)):
                self.weights_ih[i][j] += self.lr * hidden_deltas[i] * inputs[j]
            self.bias_h[i] += self.lr * hidden_deltas[i]

        return sum(e**2 for e in output_errors) / len(output_errors)

# ═══ Train XOR Problem ═══
print("Training Neural Network on XOR Problem")
print("=" * 45)
print("XOR: The classic non-linear problem")
print("  0 XOR 0 = 0")
print("  0 XOR 1 = 1")
print("  1 XOR 0 = 1")
print("  1 XOR 1 = 0")

nn = NeuralNetwork(input_size=2, hidden_size=4, output_size=1)

training_data = [
    ([0, 0], [0]),
    ([0, 1], [1]),
    ([1, 0], [1]),
    ([1, 1], [0]),
]

print("\\nTraining...")
for epoch in range(5000):
    total_error = 0
    for inputs, targets in training_data:
        total_error += nn.train(inputs, targets)
    if epoch % 1000 == 0:
        print(f"  Epoch {epoch:>5}: Error = {total_error:.6f}")

print(f"  Epoch  5000: Error = {total_error:.6f}")

print("\\nResults after training:")
print("-" * 30)
for inputs, targets in training_data:
    output = nn.forward(inputs)
    predicted = round(output[0])
    print(f"  {inputs[0]} XOR {inputs[1]} = {output[0]:.4f} (rounded: {predicted}, expected: {targets[0]})")`
      },
      {
        title: 'Transformer Self-Attention Mechanism',
        language: 'python',
        code: `# Simplified Transformer Self-Attention
import math

def softmax(values):
    max_val = max(values)
    exp_vals = [math.exp(v - max_val) for v in values]
    total = sum(exp_vals)
    return [v / total for v in exp_vals]

def dot_product(a, b):
    return sum(x * y for x, y in zip(a, b))

def matrix_multiply(A, B_transposed):
    return [[dot_product(row, col) for col in B_transposed] for row in A]

class SelfAttention:
    """Simplified single-head self-attention mechanism"""

    def __init__(self, d_model):
        self.d_model = d_model
        self.scale = math.sqrt(d_model)

    def compute_attention(self, Q, K, V, tokens):
        """
        Q (Query): What am I looking for?
        K (Key): What do I contain?
        V (Value): What information do I provide?
        """
        seq_len = len(Q)

        # Step 1: Compute attention scores (Q * K^T / sqrt(d))
        scores = []
        for i in range(seq_len):
            row = []
            for j in range(seq_len):
                score = dot_product(Q[i], K[j]) / self.scale
                row.append(score)
            scores.append(row)

        print("Step 1: Attention Scores (Q * K^T / sqrt(d))")
        print("       ", "  ".join(f"{t:>8}" for t in tokens))
        for i, row in enumerate(scores):
            print(f"  {tokens[i]:>6}", "  ".join(f"{s:>8.3f}" for s in row))

        # Step 2: Apply softmax to get attention weights
        weights = [softmax(row) for row in scores]

        print("\\nStep 2: Attention Weights (softmax)")
        print("       ", "  ".join(f"{t:>8}" for t in tokens))
        for i, row in enumerate(weights):
            print(f"  {tokens[i]:>6}", "  ".join(f"{w:>8.3f}" for w in row))

        # Step 3: Weighted sum of values
        output = []
        for i in range(seq_len):
            weighted = [0.0] * len(V[0])
            for j in range(seq_len):
                for k in range(len(V[0])):
                    weighted[k] += weights[i][j] * V[j][k]
            output.append(weighted)

        return output, weights


# ═══ DEMO ═══
print("Transformer Self-Attention Mechanism")
print("=" * 55)
print()

tokens = ["The", "cat", "sat", "on", "mat"]
d_model = 4

# Simulated embeddings (in practice, these are learned)
embeddings = {
    "The": [0.1, 0.2, 0.3, 0.4],
    "cat": [0.5, 0.8, 0.2, 0.1],
    "sat": [0.3, 0.1, 0.7, 0.5],
    "on":  [0.2, 0.3, 0.1, 0.2],
    "mat": [0.6, 0.7, 0.3, 0.2],
}

Q = [embeddings[t] for t in tokens]
K = [embeddings[t] for t in tokens]
V = [embeddings[t] for t in tokens]

print(f"Input: \\"{' '.join(tokens)}\\"")
print(f"Embedding dimension: {d_model}")
print()

attention = SelfAttention(d_model)
output, weights = attention.compute_attention(Q, K, V, tokens)

print("\\nStep 3: Context-Aware Output Vectors")
for i, token in enumerate(tokens):
    print(f"  {token:>6}: [{', '.join(f'{v:.3f}' for v in output[i])}]")

# Show which words each token attends to most
print("\\nKey Insight - What each word attends to:")
for i, token in enumerate(tokens):
    top_idx = weights[i].index(max(weights[i]))
    print(f"  '{token}' attends most to '{tokens[top_idx]}' (weight: {weights[i][top_idx]:.3f})")`
      }
    ],
    quiz: [
      {
        question: 'What are the main layers of an AI Architecture stack (bottom to top)?',
        options: [
          'Infrastructure → Data → Model → Serving → Application',
          'Application → Serving → Data → Model → Infrastructure',
          'Data → Model → Infrastructure → Serving → Application',
          'Model → Data → Serving → Infrastructure → Application'
        ],
        correct: 0,
        explanation: 'The AI architecture stack builds from bottom up: Infrastructure (hardware/cloud), Data (collection/processing), Model (training/selection), Serving (deployment/inference), Application (user-facing).'
      },
      {
        question: 'What is the key innovation of the Transformer architecture?',
        options: ['Convolutional layers', 'Self-attention mechanism', 'Recurrent connections', 'Decision trees'],
        correct: 1,
        explanation: 'The self-attention mechanism allows transformers to process all tokens in parallel and learn which parts of the input to focus on, replacing sequential processing of RNNs.'
      },
      {
        question: 'What is a Feature Store in the AI architecture?',
        options: ['A database for storing model weights', 'A centralized repository for ML features', 'A type of GPU', 'A model deployment tool'],
        correct: 1,
        explanation: 'A Feature Store is a centralized repository that standardizes the definition, storage, and access of features used in ML models. It ensures consistency between training and serving.'
      },
      {
        question: 'What does RLHF stand for in LLM training?',
        options: ['Recursive Learning from Heuristic Functions', 'Reinforcement Learning from Human Feedback', 'Regularized Linear Hidden Features', 'Real-time Learning with High Fidelity'],
        correct: 1,
        explanation: 'RLHF (Reinforcement Learning from Human Feedback) is a technique where human preferences are used to fine-tune LLMs, helping align model outputs with human values and expectations.'
      },
      {
        question: 'What is MLOps?',
        options: ['A programming language', 'The practice of deploying and maintaining ML models in production', 'A type of neural network', 'A data storage format'],
        correct: 1,
        explanation: 'MLOps combines ML and DevOps practices to deploy, monitor, and maintain ML models in production reliably. It includes version control, CI/CD, monitoring, and automated retraining.'
      }
    ]
  },

  {
    id: 'sql-for-de',
    title: 'SQL for Data Engineers',
    icon: '🗃️',
    category: 'Data Engineering',
    level: 'beginner',
    description: 'Master advanced SQL patterns used daily by data engineers — window functions, CTEs, and optimization.',
    content: {
      sections: [
        {
          title: 'Why SQL Matters for Data Engineers',
          body: `SQL is the **lingua franca of data**. Every data engineer must master it because:
- It's used in every data warehouse (BigQuery, Snowflake, Redshift)
- dbt transformations are written in SQL
- Spark SQL is one of the most popular Spark APIs
- Data quality checks and validation are often SQL-based

**Key SQL Patterns for Data Engineers:**
1. Window Functions (OVER, PARTITION BY, ROW_NUMBER)
2. Common Table Expressions (CTEs)
3. Complex JOINs and set operations
4. Aggregation and grouping
5. Data quality queries
6. Performance optimization`
        },
        {
          title: 'Window Functions',
          body: `Window functions perform calculations across a set of rows **related to the current row**, without collapsing them like GROUP BY.

**Syntax:**
\`function() OVER (PARTITION BY col ORDER BY col ROWS BETWEEN ...)\`

**Common Window Functions:**
- \`ROW_NUMBER()\`: Sequential number for each row in partition
- \`RANK()\`: Rank with gaps for ties
- \`DENSE_RANK()\`: Rank without gaps
- \`LAG()/LEAD()\`: Access previous/next row's value
- \`SUM() OVER\`: Running/cumulative totals
- \`AVG() OVER\`: Moving averages
- \`FIRST_VALUE()/LAST_VALUE()\`: First/last value in window`
        }
      ],
      resources: [
        { title: 'SQLBolt (Free Interactive)', url: 'https://sqlbolt.com/', desc: 'Free interactive SQL tutorial with exercises' },
        { title: 'Mode SQL Tutorial', url: 'https://mode.com/sql-tutorial/', desc: 'Advanced SQL tutorial with real datasets' },
        { title: 'Window Functions Guide', url: 'https://www.postgresql.org/docs/current/tutorial-window.html', desc: 'PostgreSQL official window functions tutorial' },
        { title: 'LeetCode SQL Problems', url: 'https://leetcode.com/problemset/database/', desc: 'Practice SQL problems for interview prep' }
      ]
    },
    codeSnippets: [
      {
        title: 'Window Functions & CTEs',
        language: 'python',
        code: `# SQL Window Functions & CTEs - Simulated in Python

print("═══ SQL Window Functions Examples ═══")
print()

# Sample data: Employee Sales
sales = [
    {"emp": "Alice",   "dept": "Sales",  "month": "Jan", "revenue": 15000},
    {"emp": "Alice",   "dept": "Sales",  "month": "Feb", "revenue": 18000},
    {"emp": "Alice",   "dept": "Sales",  "month": "Mar", "revenue": 22000},
    {"emp": "Bob",     "dept": "Sales",  "month": "Jan", "revenue": 12000},
    {"emp": "Bob",     "dept": "Sales",  "month": "Feb", "revenue": 20000},
    {"emp": "Bob",     "dept": "Sales",  "month": "Mar", "revenue": 19000},
    {"emp": "Charlie", "dept": "Eng",    "month": "Jan", "revenue": 25000},
    {"emp": "Charlie", "dept": "Eng",    "month": "Feb", "revenue": 28000},
    {"emp": "Charlie", "dept": "Eng",    "month": "Mar", "revenue": 30000},
    {"emp": "Diana",   "dept": "Eng",    "month": "Jan", "revenue": 22000},
    {"emp": "Diana",   "dept": "Eng",    "month": "Feb", "revenue": 24000},
    {"emp": "Diana",   "dept": "Eng",    "month": "Mar", "revenue": 21000},
]

# 1. ROW_NUMBER() OVER (PARTITION BY dept ORDER BY revenue DESC)
print("1. ROW_NUMBER() - Rank employees by revenue within department")
print("-" * 60)
print("SQL: SELECT *, ROW_NUMBER() OVER (PARTITION BY dept")
print("     ORDER BY revenue DESC) as row_num FROM sales")
print()

from itertools import groupby
for dept, group in groupby(sorted(sales, key=lambda x: x["dept"]), key=lambda x: x["dept"]):
    rows = sorted(list(group), key=lambda x: -x["revenue"])
    for i, row in enumerate(rows, 1):
        print(f"  {row['emp']:<10} {dept:<8} {row['month']:<5} \${row['revenue']:>7,}  row_num={i}")
    print()

# 2. Running Total with SUM() OVER
print("2. Running Total - SUM() OVER (ORDER BY month)")
print("-" * 60)
print("SQL: SELECT emp, month, revenue,")
print("     SUM(revenue) OVER (PARTITION BY emp ORDER BY month) as running_total")
print()

months_order = {"Jan": 1, "Feb": 2, "Mar": 3}
for emp in ["Alice", "Bob"]:
    emp_sales = sorted([s for s in sales if s["emp"] == emp],
                       key=lambda x: months_order[x["month"]])
    running = 0
    for s in emp_sales:
        running += s["revenue"]
        print(f"  {emp:<10} {s['month']:<5} \${s['revenue']:>7,}  running_total=\${running:>7,}")
    print()

# 3. LAG() - Compare to previous month
print("3. LAG() - Month-over-Month Change")
print("-" * 60)
print("SQL: SELECT emp, month, revenue,")
print("     revenue - LAG(revenue) OVER (PARTITION BY emp ORDER BY month) as change")
print()

for emp in ["Alice", "Charlie"]:
    emp_sales = sorted([s for s in sales if s["emp"] == emp],
                       key=lambda x: months_order[x["month"]])
    prev = None
    for s in emp_sales:
        change = f"\${s['revenue'] - prev:>+7,}" if prev else "    N/A"
        print(f"  {emp:<10} {s['month']:<5} \${s['revenue']:>7,}  change={change}")
        prev = s["revenue"]
    print()

# 4. CTE Example
print("4. CTE (Common Table Expression)")
print("-" * 60)
print("SQL:")
print("  WITH dept_totals AS (")
print("    SELECT dept, SUM(revenue) as total FROM sales GROUP BY dept")
print("  )")
print("  SELECT * FROM dept_totals WHERE total > 50000")
print()

dept_totals = {}
for s in sales:
    dept_totals[s["dept"]] = dept_totals.get(s["dept"], 0) + s["revenue"]

for dept, total in dept_totals.items():
    status = "INCLUDED" if total > 100000 else "FILTERED"
    print(f"  {dept:<8} Total: \${total:>9,}  [{status}]")`
      }
    ],
    quiz: [
      {
        question: 'What is the difference between ROW_NUMBER() and RANK()?',
        options: [
          'No difference',
          'ROW_NUMBER gives unique sequential numbers; RANK gives same number for ties',
          'RANK is faster than ROW_NUMBER',
          'ROW_NUMBER works only with ORDER BY'
        ],
        correct: 1,
        explanation: 'ROW_NUMBER() always assigns unique sequential integers. RANK() assigns the same rank to ties and skips the next rank(s). For example, two items tied at rank 1 both get 1, and the next gets 3.'
      },
      {
        question: 'What does a CTE (Common Table Expression) do?',
        options: [
          'Creates a permanent table',
          'Defines a temporary named result set within a query',
          'Deletes data from a table',
          'Creates an index'
        ],
        correct: 1,
        explanation: 'A CTE (WITH clause) defines a temporary named result set that exists only during the execution of the query. It makes complex queries more readable and allows self-referencing (recursive CTEs).'
      },
      {
        question: 'What does LAG() window function do?',
        options: [
          'Returns the next row value',
          'Returns the previous row value in the partition',
          'Returns the first value',
          'Returns the maximum value'
        ],
        correct: 1,
        explanation: 'LAG() accesses the value from a previous row within the same partition, based on the ORDER BY. It is commonly used for calculating differences between consecutive rows (e.g., month-over-month change).'
      },
      {
        question: 'Which clause is required to use a window function?',
        options: ['GROUP BY', 'HAVING', 'OVER', 'WHERE'],
        correct: 2,
        explanation: 'The OVER clause is required for all window functions. It defines the window (partition and ordering) over which the function operates. Without OVER, these functions cannot be used.'
      }
    ]
  },

  {
    id: 'data-lakes',
    title: 'Data Lakes & Lakehouses',
    icon: '🌊',
    category: 'Data Engineering',
    level: 'intermediate',
    description: 'Understand data lake architectures, Delta Lake, Apache Iceberg, and the modern lakehouse paradigm.',
    content: {
      sections: [
        {
          title: 'Data Lake vs Data Warehouse',
          body: `**Data Lake**: A centralized repository storing raw data at any scale in its native format.
- Stores structured, semi-structured, and unstructured data
- Schema-on-read (schema defined when data is queried)
- Uses cheap object storage (S3, GCS, ADLS)
- Risk of becoming a "data swamp" without governance

**Data Warehouse**: Optimized for structured data and analytical queries.
- Stores cleaned, transformed data
- Schema-on-write (schema defined when data is written)
- Optimized query engines
- More expensive storage

**Data Lakehouse** (Modern Approach):
- Combines the flexibility of data lakes with the reliability of data warehouses
- ACID transactions on data lakes
- Schema enforcement and evolution
- Technologies: Delta Lake, Apache Iceberg, Apache Hudi`
        },
        {
          title: 'Lakehouse Architecture',
          diagram: `
┌─────────────────────────────────────────────────────┐
│              ANALYTICS & ML LAYER                    │
│  ┌───────────┐  ┌───────────┐  ┌────────────────┐  │
│  │    BI      │  │    SQL     │  │  ML Training   │  │
│  │ (Tableau)  │  │  Queries   │  │  (Spark ML)    │  │
│  └───────────┘  └───────────┘  └────────────────┘  │
├─────────────────────────────────────────────────────┤
│            TABLE FORMAT LAYER                        │
│  ┌─────────────────────────────────────────────┐    │
│  │    Delta Lake / Apache Iceberg / Hudi        │    │
│  │  - ACID Transactions                         │    │
│  │  - Schema Enforcement & Evolution            │    │
│  │  - Time Travel (query historical data)       │    │
│  │  - Partition Pruning & Data Skipping         │    │
│  └─────────────────────────────────────────────┘    │
├─────────────────────────────────────────────────────┤
│              FILE FORMAT LAYER                       │
│  ┌──────────┐  ┌──────────┐  ┌──────────────┐      │
│  │  Parquet  │  │   ORC    │  │    Avro      │      │
│  │(columnar) │  │(columnar)│  │(row-based)   │      │
│  └──────────┘  └──────────┘  └──────────────┘      │
├─────────────────────────────────────────────────────┤
│              STORAGE LAYER                           │
│  ┌──────────┐  ┌──────────┐  ┌──────────────┐      │
│  │ AWS S3   │  │ GCS      │  │  Azure ADLS  │      │
│  └──────────┘  └──────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────┘`
        }
      ],
      resources: [
        { title: 'Delta Lake Documentation', url: 'https://docs.delta.io/', desc: 'Official Delta Lake documentation' },
        { title: 'Apache Iceberg Docs', url: 'https://iceberg.apache.org/docs/latest/', desc: 'Apache Iceberg table format documentation' },
        { title: 'Lakehouse Paper', url: 'https://www.cidrdb.org/cidr2021/papers/cidr2021_paper17.pdf', desc: 'The original Lakehouse research paper from Databricks' },
        { title: 'Data Lake vs Warehouse vs Lakehouse', url: 'https://www.databricks.com/glossary/data-lakehouse', desc: 'Clear comparison from Databricks' }
      ]
    },
    codeSnippets: [
      {
        title: 'Data Lake File Organization',
        language: 'python',
        code: `# Data Lake Organization & Partitioning Strategy

print("═══ Data Lake File Organization ═══")
print()

# Simulating a data lake directory structure
lake_structure = {
    "raw/": {
        "desc": "Landing zone - raw, unprocessed data",
        "files": [
            "events/year=2024/month=01/day=15/events_001.parquet",
            "events/year=2024/month=01/day=16/events_002.parquet",
            "users/full_export_2024-01-15.json",
            "logs/app-server/2024-01-15.log.gz",
        ]
    },
    "staging/": {
        "desc": "Cleaned and validated data",
        "files": [
            "events/year=2024/month=01/day=15/clean_events.parquet",
            "events/year=2024/month=01/day=16/clean_events.parquet",
            "users/validated_users.parquet",
        ]
    },
    "curated/": {
        "desc": "Business-ready, aggregated datasets",
        "files": [
            "daily_metrics/year=2024/month=01/metrics.parquet",
            "user_profiles/current_snapshot.parquet",
            "product_analytics/weekly_rollup.parquet",
        ]
    }
}

for zone, info in lake_structure.items():
    print(f"s3://my-data-lake/{zone}")
    print(f"  Purpose: {info['desc']}")
    for f in info["files"]:
        print(f"  └── {f}")
    print()

# Partitioning strategy
print("═══ Partitioning Strategies ═══")
print()

strategies = [
    {
        "name": "Date-based (Most Common)",
        "path": "s3://lake/events/year=2024/month=01/day=15/",
        "pros": "Fast time-range queries, natural data lifecycle",
        "cons": "Small files if low volume",
    },
    {
        "name": "Hash-based",
        "path": "s3://lake/users/bucket=0042/",
        "pros": "Even distribution, good for JOINs",
        "cons": "No natural ordering",
    },
    {
        "name": "Composite",
        "path": "s3://lake/orders/region=US/year=2024/month=01/",
        "pros": "Prunes on multiple dimensions",
        "cons": "Can create too many small partitions",
    },
]

for s in strategies:
    print(f"Strategy: {s['name']}")
    print(f"  Path:  {s['path']}")
    print(f"  Pros:  {s['pros']}")
    print(f"  Cons:  {s['cons']}")
    print()

# File format comparison
print("═══ File Format Comparison ═══")
print()
formats = [
    ["Format",  "Type",     "Compression", "Best For"],
    ["Parquet", "Columnar", "Excellent",   "Analytics, DW, Spark"],
    ["ORC",     "Columnar", "Excellent",   "Hive-heavy workloads"],
    ["Avro",    "Row",      "Good",        "Streaming, schema evolution"],
    ["JSON",    "Row",      "Poor",        "APIs, config, small data"],
    ["CSV",     "Row",      "Poor",        "Simple exports, legacy"],
]

widths = [max(len(row[i]) for row in formats) for i in range(4)]
for j, row in enumerate(formats):
    print("  " + " | ".join(v.ljust(w) for v, w in zip(row, widths)))
    if j == 0:
        print("  " + "-+-".join("-" * w for w in widths))

print("\\nRecommendation: Use Parquet for 90% of data lake use cases.")`
      }
    ],
    quiz: [
      {
        question: 'What is the main advantage of a Data Lakehouse over a Data Lake?',
        options: ['Cheaper storage', 'ACID transactions and schema enforcement', 'Faster ingestion', 'Simpler architecture'],
        correct: 1,
        explanation: 'A Lakehouse adds ACID transactions, schema enforcement, and time travel capabilities to data lakes using table formats like Delta Lake or Apache Iceberg, combining lake flexibility with warehouse reliability.'
      },
      {
        question: 'Which file format is best for analytical queries in a data lake?',
        options: ['CSV', 'JSON', 'Parquet', 'XML'],
        correct: 2,
        explanation: 'Parquet is a columnar file format with excellent compression and encoding. It allows query engines to read only the columns needed, making it ideal for analytical workloads.'
      },
      {
        question: 'What does "schema-on-read" mean in data lakes?',
        options: ['Schema is defined when writing data', 'Schema is defined when reading/querying data', 'Schema is never defined', 'Schema is automatically generated'],
        correct: 1,
        explanation: 'Schema-on-read means data is stored in its raw form without enforcing a schema at write time. The schema is applied when the data is read/queried, providing flexibility but requiring consumers to handle schema variations.'
      }
    ]
  },

  {
    id: 'orchestration',
    title: 'Workflow Orchestration',
    icon: '🎯',
    category: 'Data Engineering',
    level: 'intermediate',
    description: 'Master workflow orchestration with Airflow DAGs, task dependencies, scheduling, and monitoring.',
    content: {
      sections: [
        {
          title: 'What is Workflow Orchestration?',
          body: `**Workflow orchestration** is the automated configuration, coordination, and management of data pipeline tasks.

**Why Orchestration?**
- Schedule complex workflows with dependencies
- Handle retries and failures gracefully
- Monitor pipeline health and SLAs
- Manage dependencies between tasks

**Popular Orchestration Tools:**
- **Apache Airflow**: Most popular, Python-based, extensive community
- **Prefect**: Modern Python-native orchestration
- **Dagster**: Software-defined assets approach
- **Mage**: Modern, visual pipeline builder

**Core Concept — DAG (Directed Acyclic Graph):**
A DAG defines the order of tasks and their dependencies. "Directed" means tasks flow in one direction. "Acyclic" means no circular dependencies.`
        },
        {
          title: 'Airflow DAG Structure',
          diagram: `
                    ┌──────────────┐
                    │  start_task  │
                    └──────┬───────┘
                           │
              ┌────────────┼────────────┐
              │            │            │
        ┌─────┴─────┐ ┌───┴────┐ ┌────┴─────┐
        │ extract_  │ │extract_│ │ extract_ │
        │ api_data  │ │db_data │ │ s3_files │
        └─────┬─────┘ └───┬────┘ └────┬─────┘
              │            │            │
              └────────────┼────────────┘
                           │
                    ┌──────┴───────┐
                    │  validate    │
                    │  raw_data    │
                    └──────┬───────┘
                           │
                    ┌──────┴───────┐
                    │  transform   │
                    │  data        │
                    └──────┬───────┘
                           │
              ┌────────────┼────────────┐
              │                         │
        ┌─────┴─────┐           ┌──────┴─────┐
        │ load_to   │           │ load_to    │
        │ warehouse │           │ data_lake  │
        └─────┬─────┘           └──────┬─────┘
              │                         │
              └────────────┬────────────┘
                           │
                    ┌──────┴───────┐
                    │  send_report │
                    └──────────────┘`
        }
      ],
      resources: [
        { title: 'Apache Airflow Tutorial', url: 'https://airflow.apache.org/docs/apache-airflow/stable/tutorial/', desc: 'Official Airflow tutorial for beginners' },
        { title: 'Astronomer Guides', url: 'https://www.astronomer.io/guides/', desc: 'Practical Airflow guides and best practices' },
        { title: 'Prefect Documentation', url: 'https://docs.prefect.io/', desc: 'Modern Python orchestration alternative' },
        { title: 'Dagster University', url: 'https://dagster.io/university', desc: 'Free courses on Dagster orchestration' }
      ]
    },
    codeSnippets: [
      {
        title: 'DAG Orchestration Simulator',
        language: 'python',
        code: `# Workflow Orchestration - DAG Simulator
import time
from datetime import datetime

class Task:
    def __init__(self, task_id, execute_fn, retries=2):
        self.task_id = task_id
        self.execute_fn = execute_fn
        self.retries = retries
        self.status = "pending"
        self.result = None
        self.upstream = []

    def set_upstream(self, *tasks):
        self.upstream.extend(tasks)
        return self

class DAG:
    def __init__(self, dag_id, schedule):
        self.dag_id = dag_id
        self.schedule = schedule
        self.tasks = {}

    def add_task(self, task):
        self.tasks[task.task_id] = task
        return task

    def run(self):
        print(f"DAG: {self.dag_id}")
        print(f"Schedule: {self.schedule}")
        print(f"Start: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
        print("=" * 55)

        completed = set()
        while len(completed) < len(self.tasks):
            for task_id, task in self.tasks.items():
                if task_id in completed:
                    continue

                # Check dependencies
                deps_met = all(dep.task_id in completed for dep in task.upstream)
                if not deps_met:
                    continue

                # Execute task with retry logic
                for attempt in range(task.retries + 1):
                    try:
                        print(f"\\n[RUN] {task_id} (attempt {attempt + 1})")
                        task.result = task.execute_fn()
                        task.status = "success"
                        print(f"  [OK] {task_id} completed")
                        completed.add(task_id)
                        break
                    except Exception as e:
                        if attempt < task.retries:
                            print(f"  [RETRY] {task_id} failed: {e}")
                        else:
                            task.status = "failed"
                            print(f"  [FAIL] {task_id}: {e}")
                            completed.add(task_id)

        print("\\n" + "=" * 55)
        print("DAG Execution Summary:")
        for tid, t in self.tasks.items():
            icon = "OK" if t.status == "success" else "FAIL"
            print(f"  [{icon}] {tid}")

# ═══ Define Pipeline ═══
dag = DAG("daily_sales_pipeline", "0 6 * * *  (Daily at 6 AM)")

extract_api = dag.add_task(Task("extract_api_data", lambda: {
    "records": [
        {"id": 1, "product": "Widget", "amount": 29.99},
        {"id": 2, "product": "Gadget", "amount": 149.50},
        {"id": 3, "product": "Doohickey", "amount": 9.99},
    ]
}))

extract_db = dag.add_task(Task("extract_db_data", lambda: {
    "customers": [
        {"id": 1, "name": "Alice", "tier": "Gold"},
        {"id": 2, "name": "Bob", "tier": "Silver"},
    ]
}))

def validate():
    api = extract_api.result
    db = extract_db.result
    print(f"    Validating {len(api['records'])} sales, {len(db['customers'])} customers")
    return {"valid": True, "records": len(api["records"])}

validate_task = dag.add_task(Task("validate_data", validate))
validate_task.set_upstream(extract_api, extract_db)

def transform():
    count = validate_task.result["records"]
    total = sum(r["amount"] for r in extract_api.result["records"])
    print(f"    Transformed {count} records, total: \${total:.2f}")
    return {"count": count, "total": total}

transform_task = dag.add_task(Task("transform_data", transform))
transform_task.set_upstream(validate_task)

def load():
    result = transform_task.result
    print(f"    Loaded {result['count']} records to warehouse")
    return {"loaded": result["count"]}

load_task = dag.add_task(Task("load_to_warehouse", load))
load_task.set_upstream(transform_task)

def report():
    loaded = load_task.result["loaded"]
    total = transform_task.result["total"]
    print(f"    Report: {loaded} records, \${total:.2f} total revenue")

report_task = dag.add_task(Task("send_report", report))
report_task.set_upstream(load_task)

# Run the DAG
dag.run()`
      }
    ],
    quiz: [
      {
        question: 'What does DAG stand for in workflow orchestration?',
        options: ['Data Aggregation Gateway', 'Directed Acyclic Graph', 'Database Access Group', 'Dynamic Application Grid'],
        correct: 1,
        explanation: 'DAG stands for Directed Acyclic Graph. "Directed" means tasks flow in one direction, and "Acyclic" means there are no circular dependencies — a task cannot depend on itself or create loops.'
      },
      {
        question: 'Which is the most widely adopted workflow orchestration tool?',
        options: ['Prefect', 'Apache Airflow', 'Luigi', 'Cron'],
        correct: 1,
        explanation: 'Apache Airflow is the most widely adopted workflow orchestration tool, used by companies like Airbnb, Uber, and Spotify. It has the largest community and ecosystem of providers.'
      },
      {
        question: 'Why is the "acyclic" property important in a DAG?',
        options: ['It makes the graph prettier', 'It prevents infinite loops in task execution', 'It reduces memory usage', 'It speeds up execution'],
        correct: 1,
        explanation: 'The acyclic property ensures there are no circular dependencies. Without this constraint, a pipeline could have tasks that wait for each other indefinitely, causing infinite loops.'
      }
    ]
  },

  {
    id: 'data-quality',
    title: 'Data Quality & Testing',
    icon: '✅',
    category: 'Data Engineering',
    level: 'advanced',
    description: 'Implement data quality frameworks, testing strategies, and monitoring for production data pipelines.',
    content: {
      sections: [
        {
          title: 'Why Data Quality Matters',
          body: `**"Garbage in, garbage out"** — bad data leads to bad decisions, broken ML models, and compliance violations.

**Data Quality Dimensions:**
- **Completeness**: Are all required fields present?
- **Accuracy**: Does the data reflect reality?
- **Consistency**: Is data consistent across sources?
- **Timeliness**: Is data available when needed?
- **Uniqueness**: Are there duplicate records?
- **Validity**: Does data conform to expected formats?

**Cost of Bad Data:**
- IBM estimates poor data quality costs the US economy $3.1 trillion per year
- Gartner reports that poor data quality costs organizations an average of $12.9M annually`
        },
        {
          title: 'Data Quality Framework',
          body: `**Great Expectations** is the leading open-source data quality framework.

**Key Concepts:**
1. **Expectations**: Declarative statements about data (e.g., "column X should never be null")
2. **Validation**: Running expectations against data to produce results
3. **Data Docs**: Auto-generated documentation of data quality
4. **Checkpoints**: Bundles of validations that run together

**Testing Pyramid for Data:**
- **Unit Tests**: Test individual transformation functions
- **Integration Tests**: Test pipeline components together
- **Data Quality Tests**: Validate data at every stage
- **Contract Tests**: Validate schema agreements between producers and consumers`
        }
      ],
      resources: [
        { title: 'Great Expectations Docs', url: 'https://docs.greatexpectations.io/', desc: 'Open-source data quality framework' },
        { title: 'dbt Tests Guide', url: 'https://docs.getdbt.com/docs/build/data-tests', desc: 'Data testing with dbt' },
        { title: 'Data Quality at Scale', url: 'https://eng.uber.com/monitoring-data-quality-at-scale/', desc: 'Uber\'s approach to data quality monitoring' },
        { title: 'Soda Core', url: 'https://docs.soda.io/', desc: 'Open-source data quality tool' }
      ]
    },
    codeSnippets: [
      {
        title: 'Data Quality Framework',
        language: 'python',
        code: `# Data Quality Framework Implementation

class DataQualityCheck:
    def __init__(self, name, check_fn, severity="error"):
        self.name = name
        self.check_fn = check_fn
        self.severity = severity

class DataQualitySuite:
    def __init__(self, suite_name):
        self.suite_name = suite_name
        self.checks = []
        self.results = []

    def add_check(self, name, check_fn, severity="error"):
        self.checks.append(DataQualityCheck(name, check_fn, severity))

    def expect_not_null(self, data, column):
        def check():
            nulls = sum(1 for row in data if row.get(column) is None)
            return nulls == 0, f"{nulls} null values found in '{column}'"
        self.add_check(f"not_null({column})", check)

    def expect_unique(self, data, column):
        def check():
            values = [row[column] for row in data if column in row]
            dupes = len(values) - len(set(values))
            return dupes == 0, f"{dupes} duplicate values in '{column}'"
        self.add_check(f"unique({column})", check)

    def expect_in_range(self, data, column, min_val, max_val):
        def check():
            violations = [row[column] for row in data
                         if column in row and not (min_val <= row[column] <= max_val)]
            return len(violations) == 0, f"{len(violations)} values outside [{min_val}, {max_val}]"
        self.add_check(f"in_range({column}, {min_val}-{max_val})", check)

    def expect_values_in_set(self, data, column, valid_set):
        def check():
            invalid = [row[column] for row in data
                      if column in row and row[column] not in valid_set]
            return len(invalid) == 0, f"{len(invalid)} invalid values: {set(invalid)}"
        self.add_check(f"values_in_set({column})", check)

    def expect_row_count(self, data, min_count):
        def check():
            count = len(data)
            return count >= min_count, f"Expected >= {min_count} rows, got {count}"
        self.add_check(f"row_count >= {min_count}", check)

    def run(self):
        print(f"Data Quality Suite: {self.suite_name}")
        print("=" * 60)

        passed = 0
        failed = 0
        for check in self.checks:
            success, message = check.check_fn()
            status = "PASS" if success else "FAIL"
            icon = "OK" if success else "XX"
            print(f"  [{icon}] {check.name}")
            if not success:
                print(f"       -> {message}")
                failed += 1
            else:
                passed += 1

        total = passed + failed
        pct = (passed / total * 100) if total > 0 else 0
        print(f"\\nResults: {passed}/{total} checks passed ({pct:.0f}%)")
        print(f"Status: {'ALL CLEAR' if failed == 0 else f'{failed} ISSUES FOUND'}")
        return failed == 0


# ═══ Sample Dataset ═══
orders = [
    {"id": 1001, "customer": "Alice", "amount": 150.00, "status": "completed", "region": "US"},
    {"id": 1002, "customer": "Bob", "amount": 89.99, "status": "completed", "region": "EU"},
    {"id": 1003, "customer": None, "amount": 299.00, "status": "pending", "region": "US"},
    {"id": 1004, "customer": "Diana", "amount": -50.00, "status": "refund", "region": "US"},
    {"id": 1005, "customer": "Eve", "amount": 599.99, "status": "completed", "region": "APAC"},
    {"id": 1001, "customer": "Alice", "amount": 150.00, "status": "completed", "region": "US"},
    {"id": 1006, "customer": "Frank", "amount": 0, "status": "invalid", "region": "XX"},
]

print(f"Dataset: {len(orders)} order records\\n")

suite = DataQualitySuite("Orders Table Validation")

suite.expect_not_null(orders, "customer")
suite.expect_unique(orders, "id")
suite.expect_in_range(orders, "amount", 0.01, 10000)
suite.expect_values_in_set(orders, "status", {"completed", "pending", "refund", "cancelled"})
suite.expect_values_in_set(orders, "region", {"US", "EU", "APAC"})
suite.expect_row_count(orders, 5)

suite.run()`
      }
    ],
    quiz: [
      {
        question: 'Which is NOT a dimension of data quality?',
        options: ['Completeness', 'Accuracy', 'Velocity', 'Timeliness'],
        correct: 2,
        explanation: 'Velocity is one of the "3 Vs" of Big Data (Volume, Velocity, Variety), not a data quality dimension. The six dimensions of data quality are: Completeness, Accuracy, Consistency, Timeliness, Uniqueness, and Validity.'
      },
      {
        question: 'What does Great Expectations call a declarative statement about data?',
        options: ['A test', 'An expectation', 'A rule', 'A constraint'],
        correct: 1,
        explanation: 'In Great Expectations, an "expectation" is a declarative statement about data — e.g., "I expect this column to never be null" or "I expect values in this column to be between 0 and 100."'
      },
      {
        question: 'At what level should data quality checks run in a pipeline?',
        options: ['Only at the source', 'Only at the destination', 'At every stage', 'Only once a week'],
        correct: 2,
        explanation: 'Data quality checks should run at every stage of the pipeline — after extraction, after transformation, and after loading. This catches issues early and prevents bad data from propagating downstream.'
      }
    ]
  },

  {
    id: 'cloud-de',
    title: 'Cloud Data Engineering',
    icon: '☁️',
    category: 'Data Engineering',
    level: 'advanced',
    description: 'Compare AWS, GCP, and Azure data services and learn cloud-native data engineering patterns.',
    content: {
      sections: [
        {
          title: 'Cloud Provider Comparison',
          body: `Each major cloud provider offers a comprehensive data engineering toolkit:

**Storage:**
| Service | AWS | GCP | Azure |
|---------|-----|-----|-------|
| Object Storage | S3 | Cloud Storage | Blob Storage |
| Data Warehouse | Redshift | BigQuery | Synapse Analytics |
| NoSQL DB | DynamoDB | Firestore/Bigtable | Cosmos DB |

**Processing:**
| Service | AWS | GCP | Azure |
|---------|-----|-----|-------|
| Batch ETL | AWS Glue | Dataflow | Data Factory |
| Streaming | Kinesis | Pub/Sub + Dataflow | Event Hubs |
| Spark | EMR | Dataproc | HDInsight/Databricks |

**Orchestration:**
| Service | AWS | GCP | Azure |
|---------|-----|-----|-------|
| Workflow | Step Functions | Cloud Composer | Data Factory |
| Managed Airflow | MWAA | Cloud Composer | - |`
        },
        {
          title: 'Cloud-Native Architecture',
          diagram: `
┌────────────────────────────────────────────────────┐
│                 Cloud Data Platform                  │
├────────────────────────────────────────────────────┤
│                                                     │
│  ┌─────────────┐   ┌──────────────┐                │
│  │ Event Stream │   │ API Gateway  │   INGESTION    │
│  │ (Kinesis/    │   │ (REST/gRPC)  │                │
│  │  Pub/Sub)    │   └──────┬───────┘                │
│  └──────┬──────┘          │                         │
│         │                  │                         │
│  ┌──────┴──────────────────┴──────┐                │
│  │        Object Storage          │   STORAGE       │
│  │     (S3 / GCS / ADLS)         │   (Data Lake)   │
│  └──────────────┬────────────────┘                 │
│                  │                                   │
│  ┌──────────────┴────────────────┐                 │
│  │    Serverless Processing       │   PROCESSING    │
│  │  (Glue / Dataflow / Spark)    │                 │
│  └──────────────┬────────────────┘                 │
│                  │                                   │
│  ┌──────────────┴────────────────┐                 │
│  │      Data Warehouse            │   ANALYTICS     │
│  │ (Redshift/BigQuery/Synapse)   │                 │
│  └──────────────┬────────────────┘                 │
│                  │                                   │
│  ┌──────────────┴────────────────┐                 │
│  │    BI & ML Services            │   CONSUMPTION   │
│  │ (QuickSight/Looker/PowerBI)   │                 │
│  └───────────────────────────────┘                 │
└────────────────────────────────────────────────────┘`
        }
      ],
      resources: [
        { title: 'AWS Data Analytics Learning Path', url: 'https://aws.amazon.com/training/learn-about/data-analytics/', desc: 'Free AWS data engineering learning resources' },
        { title: 'Google Cloud Data Engineering', url: 'https://cloud.google.com/learn/training/data-engineering-and-analytics', desc: 'GCP data engineering learning path' },
        { title: 'Azure Data Engineer Path', url: 'https://learn.microsoft.com/en-us/credentials/certifications/azure-data-engineer/', desc: 'Microsoft Azure data engineering certification' },
        { title: 'Cloud Cost Optimization', url: 'https://www.finops.org/', desc: 'FinOps Foundation — cloud cost management' }
      ]
    },
    codeSnippets: [
      {
        title: 'Cloud Service Comparison Tool',
        language: 'python',
        code: `# Cloud Data Engineering - Service Comparison

print("═══ Cloud Data Engineering Services Comparison ═══\\n")

services = {
    "Object Storage": {
        "AWS": ("S3", "$0.023/GB/mo", "11 9's durability"),
        "GCP": ("Cloud Storage", "$0.020/GB/mo", "11 9's durability"),
        "Azure": ("Blob Storage", "$0.018/GB/mo", "16 9's durability"),
    },
    "Data Warehouse": {
        "AWS": ("Redshift", "From $0.25/hr", "Columnar, up to 2PB"),
        "GCP": ("BigQuery", "$5/TB scanned", "Serverless, auto-scale"),
        "Azure": ("Synapse", "From $1.20/hr", "Dedicated + serverless"),
    },
    "Stream Processing": {
        "AWS": ("Kinesis", "$0.015/shard/hr", "Real-time, 7d retention"),
        "GCP": ("Pub/Sub + Dataflow", "$0.04/GB", "Serverless, auto-scale"),
        "Azure": ("Event Hubs", "$0.028/unit/hr", "Kafka-compatible"),
    },
    "ETL / Batch": {
        "AWS": ("Glue", "$0.44/DPU/hr", "Serverless Spark"),
        "GCP": ("Dataflow", "$0.056/vCPU/hr", "Apache Beam runner"),
        "Azure": ("Data Factory", "$0.25/activity run", "Visual pipeline builder"),
    },
    "Orchestration": {
        "AWS": ("MWAA", "From $0.49/hr", "Managed Airflow"),
        "GCP": ("Cloud Composer", "From $0.35/hr", "Managed Airflow"),
        "Azure": ("Data Factory", "Included", "Built-in scheduling"),
    },
}

for category, providers in services.items():
    print(f"{'─' * 65}")
    print(f"  {category}")
    print(f"{'─' * 65}")
    for provider, (service, pricing, notes) in providers.items():
        print(f"  {provider:>6}: {service:<22} {pricing:<20} {notes}")
    print()

# Architecture recommendation
print("═══ Architecture Decision Guide ═══\\n")

decisions = [
    ("Small team, SQL-heavy", "GCP BigQuery",
     "Serverless, pay-per-query, no cluster management"),
    ("Enterprise, multi-cloud", "Snowflake + Airflow",
     "Cloud-agnostic, strong governance, separation of concerns"),
    ("Real-time + batch", "AWS Kinesis + Glue + Redshift",
     "Full AWS integration, mature ecosystem"),
    ("Cost-sensitive, open-source", "Spark on K8s + Iceberg + Trino",
     "No vendor lock-in, community-driven"),
    ("ML-heavy workloads", "Databricks Lakehouse",
     "Unified analytics, built-in ML, Delta Lake"),
]

print(f"{'Scenario':<30} {'Recommendation':<25} {'Why'}")
print("─" * 90)
for scenario, rec, why in decisions:
    print(f"  {scenario:<28} {rec:<25} {why}")`
      }
    ],
    quiz: [
      {
        question: 'Which GCP service is a serverless data warehouse?',
        options: ['Cloud Dataflow', 'BigQuery', 'Cloud Dataproc', 'Cloud Pub/Sub'],
        correct: 1,
        explanation: 'Google BigQuery is a serverless, highly scalable data warehouse. You pay per query ($5/TB scanned) with no infrastructure to manage, and it can process petabytes of data.'
      },
      {
        question: 'What is the main advantage of serverless processing (e.g., AWS Glue)?',
        options: ['Always cheaper', 'No infrastructure management needed', 'Faster than all alternatives', 'Only works with small data'],
        correct: 1,
        explanation: 'Serverless processing removes the need to manage infrastructure (servers, scaling, patching). The cloud provider handles all operational aspects while you focus on writing transformation logic.'
      },
      {
        question: 'Which pattern best describes modern cloud data architecture?',
        options: ['All data in one database', 'Separate ingestion, storage, processing, and analytics layers', 'Only batch processing', 'Single-server architecture'],
        correct: 1,
        explanation: 'Modern cloud data architecture separates concerns into layers: ingestion (stream/batch), storage (data lake), processing (ETL/ELT), analytics (warehouse), and consumption (BI/ML). Each can scale independently.'
      }
    ]
  }
]

export const categories = [
  { name: 'Data Engineering', icon: '🔧', description: 'Core data engineering skills' },
  { name: 'AI Architecture', icon: '🧠', description: 'AI system design and architecture' },
]

export default topics
