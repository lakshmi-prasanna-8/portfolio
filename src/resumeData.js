export const profile = {
  name: 'Lakshmi Prasanna Valdas',
  headline: 'AI/ML Engineer',
  tagline: 'Machine Learning · Agentic AI · Generative AI · RAG · MLOps',
  summary: 'AI/ML Engineer with 3+ years of experience building production-grade machine learning systems across healthcare, financial services, and enterprise technology. I combine supervised learning, deep learning, and NLP with Agentic AI, Retrieval-Augmented Generation (RAG), LLMOps, and Responsible AI.',
  email: 'lakshmiprasannav8124@gmail.com',
  linkedin: 'https://www.linkedin.com/in/prasanna-v08',
  github: 'https://github.com/lakshmi-prasanna-8',
}
export const JOBS = [
  {
    company: 'Cigna Healthcare', role: 'AI/ML Engineer', date: 'Mar 2026 – Present', location: 'TX, USA',
    bullets: [
      'Designed an Agentic AI prior authorization workflow using LangGraph, GPT-4o, human-in-the-loop escalation and AgentOps tracing, reducing manual review workload for 42 utilization management clinicians from 9 to 3 hours per daily shift.',
      'Launched a HIPAA-compliant RAG system with LlamaIndex, Weaviate and AWS Bedrock, giving 65 care managers access to 7,500 coverage policy documents and reducing per-case research time from 22 to 8 minutes.',
      'Built a streaming claims fraud detection pipeline with Apache Kafka and SageMaker-hosted XGBoost trained on 18 months of adjudicated claims, flagging $280K in suspicious overpayments in its first 6 months of production.',
      'Automated the lifecycle of 4 production healthcare models using Kubeflow, MLflow, a centralized model registry and AI governance, cutting deployment cycles from 4 weeks to 6 days and freeing 3 data scientists from manual promotion work.',
      'Integrated a fine-tuned Llama-3-8B Clinical NLP model to propose ICD-10 and CPT codes from HL7-sourced notes across 11,000 monthly encounters, reducing monthly manual coding discrepancies from 160 to 45 cases.',
      'Productionized LightGBM member risk stratification with Snowpark feature engineering and SHAP explainability for a 12,000-member regional cohort, surfacing 110 high-risk members monthly for outreach.',
    ],
  },
  {
    company: 'Morgan Stanley', role: 'AI/ML Engineer', date: 'Aug 2025 – Mar 2026', location: 'NY, USA',
    bullets: [
      'Architected a financial document intelligence RAG platform using LangChain, Pinecone and GPT-4, enabling 20+ equity research analysts to query SEC filings with sub-2-second response latency.',
      'Fine-tuned LLaMA-2-13B with LoRA (PEFT) and Hugging Face Transformers on 180K proprietary earnings-call tokens, improving sentiment classification F1 from 0.74 to 0.84 across 2 equity asset classes.',
      'Optimized real-time model serving on Kubernetes with NVIDIA Triton, reducing on-demand portfolio risk scoring latency from 340ms to 85ms for 3,500 intraday scoring requests.',
      'Orchestrated SageMaker, Airflow and MLflow pipelines with a centralized model registry, reducing retraining cycles from 3 weeks to 4 days across 3 production risk models.',
      'Implemented Evidently AI, Prometheus, Grafana and Ragas monitoring for drift and LLM quality, catching 3 degradation events within 4 months before downstream impact.',
      'Delivered SHAP explainability and AI governance reports for 2 regulatory submissions in collaboration with quantitative risk teams under SR 11-7 standards.',
    ],
  },
  {
    company: 'Dell Technologies', role: 'Machine Learning Engineer', date: 'Jun 2021 – Jul 2023', location: 'Bengaluru, India',
    bullets: [
      'Built a PyTorch recommendation model on Spark features from 80K daily interactions, contributing to an estimated $680K in incremental annualized cross-sell revenue.',
      'Fine-tuned a BERT classifier on 42K support tickets for priority routing, reducing first-response time from 6.8 to 2.3 hours across 3 support tiers.',
      'Constructed AWS EMR and PySpark pipelines transforming 1.2 TB of telemetry into 90 production features, reducing computation time from 9 to 2 hours per training run.',
      'Deployed XGBoost predictive maintenance on GCP with 0.93 ROC-AUC and an estimated $1.4M in avoided annual unplanned downtime.',
      'Established Docker, Jenkins and FastAPI CI/CD with model versioning and canary deployment, reducing lead time from 4 weeks to 5 days across 3 live services.',
      'Centralized feature engineering using Feast, Redis and PostgreSQL, cutting training data preparation from 11 hours to 90 minutes across 4 downstream production models.',
      'Modeled quarterly hardware demand across 6 product lines using Prophet and LightGBM on SageMaker, with AWS Glue upstream preparation and a projected $1.1M annual reduction in overstock write-downs.',
    ],
  },
]
export const PROJECTS = [
  {
    title: 'Multimodal Financial Document Intelligence & QA', tag: 'GenAI · RAG · Financial AI',
    stack: 'Python · LangChain · Pinecone · Cohere Rerank · FastAPI',
    points: [
      'Developed a RAG pipeline to extract, index and query SEC filings across 400+ annual reports, including embedded tables and charts.',
      'Combined dense Pinecone retrieval, sparse BM25 keyword matching and Cohere Rerank to improve top-5 answer precision from 0.61 to 0.80 on a 120-query financial document benchmark.',
    ],
  },
  {
    title: 'Real-Time Enterprise Anomaly & Fraud Detection Engine', tag: 'Streaming ML · PyTorch · Fraud Detection',
    stack: 'PyTorch · Apache Kafka · Spark Streaming · Redis',
    points: [
      'Architected a streaming ML pipeline using Kafka and Spark Streaming to evaluate transaction streams at 1,200 events per second.',
      'Trained a PyTorch autoencoder that achieved 0.94 Precision-Recall AUC with under-15ms real-time inference using Redis feature caching.',
    ],
  },
]
export const CATEGORIES = [
  {title:'Machine Learning',items:['scikit-learn','XGBoost','LightGBM','Random Forest','SVM','Logistic Regression','K-Means','Prophet','Hyperparameter Tuning','Cross-Validation','ROC-AUC','Confusion Matrix','A/B Testing']},
  {title:'Deep Learning & NLP',items:['PyTorch','TensorFlow','CNN','RNN','LSTM','Attention Mechanisms','BERT','LLaMA-2','Hugging Face Transformers','NLP','Tokenization','Named Entity Recognition','Text Classification','Feature Engineering','Distributed Training','Computer Vision']},
  {title:'Generative AI & LLMs',items:['RAG','LangChain','LlamaIndex','LangGraph','PEFT / LoRA','GPT-4','GPT-4o','Llama-3','Mistral','Embeddings','Semantic Search','Prompt Engineering','Pinecone','Weaviate','ChromaDB','AWS Bedrock','Cohere Rerank','Multi-Agent Systems','Human-in-the-Loop','vLLM','Ragas']},
  {title:'MLOps & Model Deployment',items:['MLflow','Kubeflow','Apache Airflow','Feast','NVIDIA Triton Inference Server','Ray Serve','FastAPI','Docker','Kubernetes','CI/CD','Canary Deployment','Model Registry','Experiment Tracking','ONNX','Quantization','Batch Inference','Real-Time Model Serving','Weights & Biases','Evidently AI','Arize AI']},
  {title:'Cloud & Data Engineering',items:['AWS SageMaker','AWS EMR','AWS Bedrock','AWS Glue','GCP','OCI','Apache Spark','PySpark','Snowflake / Snowpark','Databricks','Apache Kafka','Feature Pipelines','Data Validation','Data Quality','FHIR / HL7']},
  {title:'Programming & Databases',items:['Python','SQL','Scala','Bash','PostgreSQL','MongoDB','Redis','Elasticsearch','REST APIs','GraphQL','ICD-10 / CPT']},
  {title:'Governance & Compliance',items:['SHAP','Model Explainability','Responsible AI','AI Governance','LLMOps','AgentOps','Model Risk Management (SR 11-7)','Prometheus','Grafana','Git','Terraform']},
]
export const CERTS = ['Oracle Cloud Infrastructure 2025 Certified Generative AI Professional','Oracle Cloud Infrastructure AI Foundations Associate']
