const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Event schedule data
const talks = [
  {
    id: 1,
    title: "The Future of AI: Beyond Large Language Models",
    speakers: ["Dr. Sarah Chen", "Marcus Thorne"],
    category: ["AI", "Machine Learning"],
    startTime: "10:00 AM",
    endTime: "11:00 AM",
    duration: "1 hour",
    description: "Explore the next frontier of artificial intelligence, including agentic workflows, multi-modal reasoning, and the shift towards small, efficient models."
  },
  {
    id: 2,
    title: "Rust for Web Developers: Why the Hype?",
    speakers: ["Alex Rivera"],
    category: ["Rust", "WebAssembly", "WebDev"],
    startTime: "11:10 AM",
    endTime: "12:10 PM",
    duration: "1 hour",
    description: "A practical guide to integrating Rust into your web stack using WebAssembly, focusing on performance-critical components and memory safety."
  },
  {
    id: 0, // Placeholder for Lunch
    title: "Networking Lunch Break",
    speakers: [],
    category: ["Break"],
    startTime: "12:10 PM",
    endTime: "1:10 PM",
    duration: "1 hour",
    description: "Enjoy a complimentary lunch and network with fellow attendees in the main hall."
  },
  {
    id: 3,
    title: "Kubernetes at Scale: Lessons from the Trenches",
    speakers: ["Jordan Smith"],
    category: ["DevOps", "Cloud", "SRE"],
    startTime: "1:10 PM",
    endTime: "2:10 PM",
    duration: "1 hour",
    description: "Learn how to manage massive Kubernetes clusters, optimize resource allocation, and handle zero-downtime deployments in high-traffic environments."
  },
  {
    id: 4,
    title: "Building Real-time Apps with WebSockets and Redis",
    speakers: ["Leila Vance", "Chen Wei"],
    category: ["WebDev", "Real-time"],
    startTime: "2:20 PM",
    endTime: "3:20 PM",
    duration: "1 hour",
    description: "Deep dive into low-latency communication using WebSockets and how to scale real-time features using Redis Pub/Sub."
  },
  {
    id: 5,
    title: "Cybersecurity in the Age of Quantum Computing",
    speakers: ["David 'Patch' Miller"],
    category: ["Security", "Quantum"],
    startTime: "3:30 PM",
    endTime: "4:30 PM",
    duration: "1 hour",
    description: "What happens to encryption when quantum computers arrive? An overview of post-quantum cryptography and how to prepare your systems today."
  },
  {
    id: 6,
    title: "Frontend Excellence: Mastering Modern CSS",
    speakers: ["Elena Rodriguez"],
    category: ["WebDev", "Design", "CSS"],
    startTime: "4:40 PM",
    endTime: "5:40 PM",
    duration: "1 hour",
    description: "From Container Queries to Anchor Positioning, learn the latest CSS features that make modern UI development more powerful and less reliant on JS."
  }
];

// API endpoint for schedule
app.get('/api/talks', (req, res) => {
  res.json(talks);
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
