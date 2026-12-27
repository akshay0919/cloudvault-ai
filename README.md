# ☁️ CloudVault AI

> AI-powered cloud document management platform built with AWS Serverless, Next.js, FastAPI, and Amazon Bedrock.

CloudVault AI is a modern SaaS-style application that combines secure cloud document storage with Generative AI. Users can upload documents, organize them, and interact with them using AI-powered features such as document summarization, semantic search, and document chat.

> **Status:** 🚧 In Active Development

---

## ✨ Features

### Authentication
- Secure user authentication with Amazon Cognito
- Sign up, Sign in, Sign out
- Protected routes
- JWT-based authorization

### Document Management
- Upload PDF, DOCX, and image files
- Secure file storage with Amazon S3
- Document metadata stored in DynamoDB
- Download, rename, delete, and search documents

### AI Features
- AI-powered document summaries
- Chat with uploaded documents
- Automatic document tagging
- Semantic document search
- AI-powered file naming suggestions

### Dashboard
- Storage usage
- Recent uploads
- Document statistics
- AI usage insights

### DevOps
- GitHub Actions CI/CD
- CloudWatch monitoring
- Serverless AWS architecture

---

## 🛠 Tech Stack

### Frontend
- Next.js 15
- React
- TypeScript
- Tailwind CSS
- shadcn/ui

### Backend
- Python
- FastAPI
- AWS Lambda

### AWS
- Amazon S3
- Amazon Cognito
- Amazon API Gateway
- Amazon DynamoDB
- Amazon Bedrock
- Amazon CloudWatch
- AWS IAM

### Tools
- GitHub
- GitHub Actions
- v0
- Google Antigravity

---

## 🏗 Architecture

```text
Frontend (Next.js)
        │
Amazon Cognito
        │
API Gateway
        │
 ┌──────┴────────┐
 │               │
AWS Lambda   FastAPI (AI)
 │               │
 │        Amazon Bedrock
 │
DynamoDB
 │
Amazon S3
```

---

## 📂 Project Structure

```text
cloudvault-ai/
│
├── frontend/
├── backend/
│   ├── lambda/
│   └── fastapi/
├── infra/
├── docs/
├── .github/
└── README.md
```

---

## 🚀 Roadmap

- [x] Project initialization
- [x] UI foundation
- [ ] AWS Cognito authentication
- [ ] S3 document uploads
- [ ] DynamoDB metadata
- [ ] API Gateway & Lambda APIs
- [ ] AI document summarization
- [ ] Document chat (Amazon Bedrock)
- [ ] Semantic search
- [ ] Dashboard analytics
- [ ] CI/CD pipeline
- [ ] Production deployment

---

## 🎯 Project Goals

This project demonstrates:

- Cloud Architecture
- Serverless Computing
- Authentication & Security
- AWS Best Practices
- REST API Development
- Full-Stack Development
- Generative AI Integration
- Infrastructure Design
- Modern React Development
- Production-ready Software Engineering

---

## 📸 Screenshots

> Screenshots and demo GIFs will be added as development progresses.

---

## 📖 Documentation

Project documentation is available in the `docs/` directory.

- Architecture
- API Design
- Database Design
- Deployment Guide
- Engineering Decisions

---

## 📄 License

This project is licensed under the MIT License.
