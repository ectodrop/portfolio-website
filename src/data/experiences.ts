import { ExperienceProps } from "@/proptypes";

const experiences: ExperienceProps[] = [
    {
        company: "Mosaic",
        position: "Platform Engineer",
        startDate: "Jun 2025",
        endDate: "Present",
        bullets: [
            "Wrote a Kubernetes operator that repairs our Apache Pinot clusters on its own, so nobody gets paged for it anymore",
            "Brought compute costs down 33% by right-sizing workloads and tuning autoscaling",
            "Upgraded 3 production Kafka clusters to a new major version with no downtime",
            "Moved our monitoring onto Grafana, saving $6K a month, and set up Thanos so we keep a year of metrics instead of 2 weeks",
            "Set up automatic secret rotation with External Secrets Operator",
        ],
        skills: ["Kubernetes", "Apache Pinot", "Kafka", "GCP", "Istio", "Prometheus", "Thanos", "Grafana"],
    },
    {
        company: "Tesla",
        position: "Software Engineer Intern",
        startDate: "May 2024",
        endDate: "Aug 2024",
        bullets: [
            "Moved petabytes of data from AWS to our own data centers a month ahead of schedule by running transfers in parallel on Kubernetes",
            "Added Prometheus alerts that page through OpsGenie, which cut incident response time by 60%",
            "Made our Django REST APIs about 30% faster and halved database latency by batching queries",
        ],
        skills: ["Kubernetes", "AWS", "Django REST", "Prometheus", "OpsGenie", "Grafana"],
    },
    {
        company: "Tesla",
        position: "Software Engineer Intern",
        startDate: "Aug 2023",
        endDate: "Jan 2024",
        bullets: [
            "Replaced a set of Lambda functions with Go services on Kubernetes that handle 25K Kafka events a second",
            "Set up GitHub Actions on 3 repos to run tests and push Docker images to Artifactory",
        ],
        skills: ["Go", "Kafka", "AWS Lambda", "Kubernetes", "Docker", "GitHub Actions"],
    },
    {
        company: "Hack the Valley",
        position: "Lead Developer",
        startDate: "Feb 2023",
        endDate: "Feb 2025",
        bullets: [
            "Ran the backend for a 500+ person hackathon on DigitalOcean",
            "Built the Django REST backend for our check-in app, which made check-in and meals 70% faster to process",
            "Mentored 3 newer developers through code reviews and sprint planning",
        ],
        skills: ["Django REST", "DigitalOcean"],
    },
    {
        company: "Hitachi",
        position: "Software Analyst Intern",
        startDate: "May 2022",
        endDate: "Dec 2022",
        bullets: [
            "Wrote a Playwright test suite that runs in Jenkins and cut QA testing time by 60%",
            "Sped up a railway validation API by 40% with better indexes and partitioning",
            "Shipped 30+ UI features in Vue and cleared half the bug backlog",
        ],
        skills: ["VueJS", "Playwright", "Jenkins"],
    },
]

export default experiences
