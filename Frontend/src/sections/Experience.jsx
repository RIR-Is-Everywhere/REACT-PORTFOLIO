import { Briefcase, Calendar } from "lucide-react";

// Edit your timeline entries here.
const experience = [

    {
        role: "Senior Tech Officer",
        company: "WfX Ltd",
        period: "2022 – 2026 ",
        details: [
            "Worked part-time alongside academic studies",
            "Managed accounts for a trading website",
            "Tracked data to ensure Transfer Amounts",
            "Supported technical and operational tasks",
        ],
    },
    {
        role: "Bachelor of Science in Computer Science and Engineering (CSE)",
        company: "Green University of Bangladesh",

        period: "2022 – 2026 (Expected)",
        details: [
            "Completed multiple individual and group software development projects",
            "Gained practical experience in programming, debugging, and problem solvin",
            "Worked in team-based assignments and collaborative development",
            "Participated in lab work, technical presentations, and project reports",
            "Involved in organizing student programs, events, and tournaments",
        ],
    },
    {
        role: "Software Quality Assurance (SQA) Intern",
        company: "QA-Harbor",
        period: "2026",
        details: [
            "End-to-End Exploratory, Functional & Regression Testing",
            "Comprehensive Test Strategy, Planning & Risk-Based Test Case Design",
            "Root Cause Analysis, Defect Triage & Bug Lifecycle Management",
            "Cross-Browser UI/UX Validation & WCAG Accessibility Compliance",
            "Scalable Test Automation Framework Development (Selenium, Python & Pytest)"
        ],
    },
    {
        role: "Data-Driven Student Behavior Modeling and Dropout Prediction Using Advanced ML Techniques",
        company: "University Research Group",
        period: "2025 - 2026",
        details: [
            "Analyzing longitudinal academic and demographic data (60,924 UPV records) to identify students at risk of dropout while preventing temporal data leakage.",
            "Developing a Customized Gated-MLP deep learning model in PyTorch and Python with a learnable feature-gating layer to handle sparse tabular data and class imbalance.",
            "Detecting key attrition patterns and risk factors—such as enrollment status and pending credits—using SHAP explainability analysis.",
            "Supporting early intervention strategies by deploying an interactive Gradio risk-assessment interface and reducing false-positive advisor alerts by 265 students.",
            "Evaluating model performance on unseen future-year data using accuracy (97.62%), dropout precision (89.19%), F1-score (82.52%), AUC-ROC (0.9229), and McNemar's statistical test."
        ],
    },
];

export const Experience = () => {
    return (
        <section id="experience" className="py-20 md:py-24 section-frame">
            <div className="container mx-auto px-4 sm:px-6">
                <div className="flex items-center gap-3 mb-10">
                    <span className="p-2 rounded-full glass">
                        <Briefcase className="w-5 h-5 text-primary" />
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold">Experience</h2>
                </div>

                <div className="space-y-6">
                    {experience.map((item) => (
                        <div key={item.role} className="glass rounded-2xl p-5 sm:p-6 glow-float-card">
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                                <div>
                                    <h3 className="text-xl font-semibold">{item.role}</h3>
                                    <p className="text-muted-foreground">{item.company}</p>
                                </div>
                                <div className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                                    <Calendar className="w-4 h-4" />
                                    {item.period}
                                </div>
                            </div>
                            <ul className="mt-4 space-y-2 text-sm text-muted-foreground list-disc list-inside">
                                {item.details.map((detail) => (
                                    <li key={detail}>{detail}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
