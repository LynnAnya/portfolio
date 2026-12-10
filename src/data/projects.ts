import type { ImageMetadata } from "astro";
import brisbaneRentals from "../assets/projects/brisbane-rentals.webp";
import customerRecords from "../assets/projects/customer-records.webp";
import mealFinder from "../assets/projects/meal-finder.webp";
import videoTranscoding from "../assets/projects/video-transcoding.webp";

/** Layout of the generated mockup used when a project has no screenshot yet. */
export type PreviewLayout = "list" | "cards" | "chart" | "board";

/**
 * The project's thumbnail and hover preview: a real screenshot (16:11, from
 * src/assets/projects/) or, until there is one, a generated mockup.
 */
export type ProjectPreview =
  | { screenshot: ImageMetadata; alt: string }
  | { colour: string; layout: PreviewLayout };

export type Project = {
  year: number;
  title: string;
  /** Honest status label shown next to the title. */
  badge: "Live" | "Prototype" | "Learning project" | "Uni pair project";
  desc: string;
  tags: string[];
  github: string;
  live?: string;
  /** Extra context for the live link, e.g. "staff login only". */
  liveNote?: string;
  preview: ProjectPreview;
};

export const projects = [
  {
    year: 2026,
    title: "Customer Records System",
    badge: "Live",
    github: "https://github.com/LynnAnya/customer-records-webapp",
    live: "https://jilisan-cms.onrender.com/login/",
    liveNote: "staff login only",
    desc: "In Excel, everyone could see every customer record. The client wanted an admin to control who can view, edit or delete, and to keep some data hidden from certain roles. I built a secure, simple-to-use internal system that keeps customer data organised, with role-based access, search and filters, and nightly backups to Cloudflare R2. I chose the stack, designed the features and flow, built it with Claude Code, gathered feedback from users along the way, and tested it across devices.",
    tags: [
      "Django",
      "Tailwind CSS",
      "PostgreSQL",
      "Neon",
      "Render",
      "Cloudflare R2",
      "GitHub Actions",
    ],
    preview: {
      screenshot: customerRecords,
      alt: "Customer list in the Customer Records System, with search, filters and bulk actions",
    },
  },
  {
    year: 2026,
    title: "Meal Finder",
    badge: "Prototype",
    github: "https://github.com/LynnAnya/meal-finder-app",
    desc: "Want curry but can't choose between five places? This app compares dishes, not restaurants, because the best curry might be at a lower-rated spot. Gemini AI helps you decide by price, rating, distance and reviews.",
    tags: [
      "Flutter",
      "Dart",
      "FastAPI",
      "PostgreSQL",
      "Alembic",
      "Pytest",
      "Tailwind CSS",
      "Cloudflare R2",
      "Gemini API",
    ],
    preview: {
      screenshot: mealFinder,
      alt: "Meal Finder on three phones: dish search, side-by-side compare with Foodie AI, and favourites",
    },
  },
  {
    year: 2026,
    title: "Brisbane Rentals Data Pipeline",
    badge: "Learning project",
    github: "https://github.com/LynnAnya/brisbane-rentals-data-pipeline",
    desc: "I was hunting for a place in Brisbane and wanted real numbers on suburb rents and incomes, so I learned data engineering by building the answer. The pipeline pulls data from Excel files and Brisbane open-data APIs, cleans and tests it, then shows the trends in a dashboard. I designed the data flow, model and dashboard, and checked the data, calculations and final figures for accuracy.",
    tags: ["Python", "Snowflake", "dbt", "Power BI"],
    preview: {
      screenshot: brisbaneRentals,
      alt: "Power BI dashboard of Brisbane median rents by suburb, property type and bedrooms",
    },
  },
  {
    year: 2024,
    title: "Video Transcoding App on AWS",
    badge: "Uni pair project",
    github: "https://github.com/LynnAnya/video-transcoding-app-with-AWS",
    desc: "For a uni cloud computing project, we built a video tool people could actually use: upload a video, convert its format and apply filters, with an admin side to manage users and their videos. I owned the technical side and designed the AWS architecture: two Docker microservices on ECS behind a load balancer, with S3, DynamoDB, Cognito and SQS.",
    tags: [
      "JavaScript",
      "HTML/CSS",
      "Docker",
      "AWS ECS",
      "ECR",
      "S3",
      "DynamoDB",
      "Cognito",
      "SQS",
    ],
    preview: {
      screenshot: videoTranscoding,
      alt: "Video converter page with an uploaded video and download links for each format",
    },
  },
] satisfies Project[];
