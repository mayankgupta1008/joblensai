# CareerForge AI - AI-Powered CV Optimization Platform

CareerForge AI is a modern web application that helps job seekers optimize their CVs using advanced AI technology. The platform analyzes resumes against specific job requirements and provides personalized suggestions to improve chances of landing interviews.

## 🌟 Features

- **AI-Powered CV Analysis**: Get personalized optimization tips using advanced AI models
- **Job Posting Integration**: Analyze CV against specific job requirements from LinkedIn
- **User Dashboard**: Track and manage your CV optimization history
- **Multiple AI Models**: Choose from various AI models for different optimization strategies
- **Secure Authentication**: Built-in user authentication and profile management
- **Responsive Design**: Modern UI that works seamlessly across all devices

## 🚀 Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS, Radix UI Components
- **Authentication**: Clerk
- **Database**: MongoDB with Mongoose
- **AI Integration**: OpenRouter AI SDK
- **File Handling**: UploadThing
- **Form Handling**: React Hook Form
- **PDF Processing**: PDF2JSON, Puppeteer
- **UI Components**: Custom components with Radix UI primitives

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- MongoDB instance
- Clerk account for authentication
- OpenRouter API key

### Installation

1. Clone the repository:

```bash
git clone https://github.com/yourusername/careerforge-ai.git
cd careerforge-ai
```

2. Install dependencies:

```bash
npm install
```

3. Set up environment variables:
   Create a `.env.local` file with the following variables:

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key
MONGODB_URI=your_mongodb_uri
OPENROUTER_API_KEY=your_openrouter_api_key
UPLOADTHING_SECRET=your_uploadthing_secret
UPLOADTHING_APP_ID=your_uploadthing_app_id
```

4. Run the development server:

```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
