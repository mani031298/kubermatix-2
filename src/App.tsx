import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import {
  AlertCircle,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Cloud,
  Code2,
  Container,
  Download,
  Globe,
  Layers,
  Loader2,
  Lock,
  Menu,
  Monitor,
  Rocket,
  Server,
  Settings,
  Shield,
  Users,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, type Variants, motion } from "motion/react";
import { useEffect, useState } from "react";
import { useSubmitContactForm } from "./hooks/useQueries";
import { downloadSourceZip } from "./utils/downloadSource";

/* ── Animation variants ──────────────────────────────────── */
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

/* ── Logo ────────────────────────────────────────────────── */
function MatrixKubeLogo({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      {/* Cube/Matrix icon */}
      <span className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-[oklch(0.60_0.16_232)] to-[oklch(0.48_0.18_248)] shadow-lg shadow-[oklch(0.60_0.16_232/0.25)]">
        <svg
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
          className="text-white"
          role="img"
          aria-label="MatrixKube Technologies logo"
        >
          <rect
            x="1"
            y="1"
            width="6"
            height="6"
            rx="1"
            fill="currentColor"
            opacity="0.9"
          />
          <rect
            x="11"
            y="1"
            width="6"
            height="6"
            rx="1"
            fill="currentColor"
            opacity="0.65"
          />
          <rect
            x="1"
            y="11"
            width="6"
            height="6"
            rx="1"
            fill="currentColor"
            opacity="0.65"
          />
          <rect
            x="11"
            y="11"
            width="6"
            height="6"
            rx="1"
            fill="currentColor"
            opacity="0.9"
          />
        </svg>
      </span>
      <span className="text-lg font-extrabold tracking-tight leading-none">
        <span className="mk-gradient-text">MatrixKube</span>
        <span className="text-foreground/90 font-medium"> Technologies</span>
      </span>
    </span>
  );
}

/* ── Navigation ──────────────────────────────────────────── */
const NAV_LINKS = [
  { label: "Home", href: "#home", ocid: "nav.home.link" },
  { label: "Services", href: "#services", ocid: "nav.services.link" },
  { label: "Training", href: "#training", ocid: "nav.training.link" },
  { label: "About", href: "#about", ocid: "nav.about.link" },
  { label: "Contact", href: "#contact", ocid: "nav.contact.link" },
];

function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[oklch(0.10_0.022_252/0.95)] backdrop-blur-xl border-b border-border shadow-2xl shadow-[oklch(0.08_0.022_252/0.6)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-18 items-center justify-between py-3">
          <MatrixKubeLogo />

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-0.5">
            {NAV_LINKS.map((link) => (
              <button
                type="button"
                key={link.href}
                data-ocid={link.ocid}
                onClick={() => handleNavClick(link.href)}
                className="px-4 py-2 text-sm font-body font-medium text-muted-foreground hover:text-foreground hover:bg-white/5 rounded-md transition-all duration-150 cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <Button
              data-ocid="nav.cta.button"
              className="mk-btn-primary px-5 h-9 text-sm rounded-md font-body"
              onClick={() => handleNavClick("#contact")}
            >
              Get a Free Consultation
              <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
            </Button>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            className="lg:hidden p-2 text-muted-foreground hover:text-foreground rounded-md transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-[oklch(0.10_0.022_252/0.97)] backdrop-blur-xl border-b border-border"
          >
            <div className="max-w-7xl mx-auto px-4 pb-5 pt-2 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <button
                  type="button"
                  key={link.href}
                  data-ocid={link.ocid}
                  onClick={() => handleNavClick(link.href)}
                  className="text-left px-3 py-2.5 text-sm font-body font-medium text-muted-foreground hover:text-foreground hover:bg-white/5 rounded-md transition-all cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
              <Button
                data-ocid="nav.cta.button"
                className="mk-btn-primary mt-2 w-full h-10 text-sm rounded-md font-body"
                onClick={() => handleNavClick("#contact")}
              >
                Get a Free Consultation
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* ── Hero Section ────────────────────────────────────────── */
function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('/assets/generated/hero-matrixkube.dim_1400x700.jpg')",
        }}
      />
      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-[oklch(0.08_0.022_252/0.55)] via-[oklch(0.08_0.022_252/0.70)] to-[oklch(0.08_0.022_252)]" />
      <div className="absolute inset-0 mk-grid-pattern opacity-100" />
      <div className="absolute inset-0 mk-mesh-bg" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="flex flex-col items-center gap-6"
        >
          <motion.div variants={fadeUp}>
            <Badge
              variant="outline"
              className="border-[oklch(0.60_0.16_232/0.45)] bg-[oklch(0.60_0.16_232/0.10)] text-[oklch(0.75_0.12_228)] text-xs font-body font-medium px-4 py-1.5 rounded-full tracking-wide"
            >
              <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[oklch(0.65_0.15_225)] animate-pulse" />
              Cloud • Kubernetes • DevSecOps • Corporate Training
            </Badge>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-[1.06] tracking-tight max-w-4xl"
          >
            Transform Your Infrastructure with{" "}
            <span className="mk-gradient-text-light">
              Cloud-Native Expertise
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="text-lg sm:text-xl font-body text-muted-foreground max-w-2xl leading-relaxed"
          >
            End-to-end cloud transformation — from architecture design and
            Kubernetes orchestration to DevSecOps pipelines and hands-on
            enterprise training.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="flex flex-col sm:flex-row gap-3 pt-2"
          >
            <Button
              data-ocid="hero.primary_button"
              size="lg"
              className="mk-btn-primary h-12 px-8 text-base rounded-lg font-body font-semibold"
              onClick={() =>
                document
                  .querySelector("#services")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Explore Services
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              data-ocid="hero.secondary_button"
              size="lg"
              className="mk-btn-outline h-12 px-8 text-base rounded-lg font-body"
              onClick={() =>
                document
                  .querySelector("#contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Talk to an Expert
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={fadeUp}
            className="mt-6 grid grid-cols-3 gap-px rounded-xl overflow-hidden border border-[oklch(0.20_0.038_252)] bg-[oklch(0.20_0.038_252/0.6)] backdrop-blur-sm max-w-md w-full"
          >
            {[
              { value: "200+", label: "Enterprise Clients" },
              { value: "CKA/CKAD", label: "Certified Experts" },
              { value: "AWS/Azure/GCP", label: "Cloud Platforms" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-[oklch(0.12_0.028_252/0.85)] py-4 px-2 text-center"
              >
                <div className="text-lg font-extrabold mk-gradient-text leading-tight">
                  {stat.value}
                </div>
                <div className="text-[11px] font-body text-muted-foreground mt-0.5 leading-tight">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 8, 0] }}
          transition={{
            duration: 1.8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        >
          <ChevronDown className="h-5 w-5 text-muted-foreground/40" />
        </motion.div>
      </div>
    </section>
  );
}

/* ── Services Section ────────────────────────────────────── */
const SERVICES = [
  {
    id: "cloud",
    icon: Cloud,
    iconClass: "mk-service-icon-cloud",
    title: "Cloud Consulting Services",
    description:
      "Strategic cloud adoption and infrastructure modernization for organizations at any stage of their cloud journey.",
    offerings: [
      "Cloud strategy & architecture design",
      "Cloud migration (on-prem to cloud)",
      "Cost optimization & governance",
      "Multi-cloud & hybrid cloud solutions",
      "Infrastructure as Code (IaC) implementation",
      "High availability & disaster recovery planning",
    ],
    ocid: "services.cloud.card",
  },
  {
    id: "kubernetes",
    icon: Container,
    iconClass: "mk-service-icon-kubernetes",
    title: "Kubernetes Consulting",
    description:
      "Production-grade container orchestration from cluster design to security hardening and operational excellence.",
    offerings: [
      "Kubernetes cluster setup & management",
      "Production-grade Kubernetes architecture",
      "Containerization of applications",
      "Helm chart development",
      "Kubernetes security hardening",
      "Performance tuning & monitoring",
    ],
    ocid: "services.kubernetes.card",
  },
  {
    id: "devsecops",
    icon: Shield,
    iconClass: "mk-service-icon-devsecops",
    title: "DevSecOps Services",
    description:
      "Seamlessly integrate development, security, and operations with automated pipelines and security-first practices.",
    offerings: [
      "CI/CD pipeline design & implementation",
      "DevSecOps transformation consulting",
      "Secure SDLC implementation",
      "Container security & vulnerability scanning",
      "Compliance & governance automation",
      "Infrastructure security automation",
    ],
    ocid: "services.devsecops.card",
  },
  {
    id: "training",
    icon: BookOpen,
    iconClass: "mk-service-icon-training",
    title: "Corporate Training Programs",
    description:
      "Industry-focused, hands-on training programs designed for enterprise teams across all experience levels.",
    offerings: [
      "Cloud Computing (AWS / Azure / GCP)",
      "Kubernetes & Docker",
      "DevOps & DevSecOps",
      "Infrastructure as Code (Terraform, Ansible)",
      "CI/CD Tools (Jenkins, GitHub Actions, GitLab CI)",
      "Cloud Security Best Practices",
    ],
    ocid: "services.training.card",
  },
];

function ServicesSection() {
  return (
    <section id="services" className="relative py-24 mk-mesh-bg">
      <div className="mk-section-divider absolute top-0 left-0 right-0" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="flex flex-col items-center text-center gap-4 mb-16"
        >
          <motion.p variants={fadeUp} className="mk-label-text">
            Our Services
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight max-w-3xl"
          >
            Expert Solutions for{" "}
            <span className="mk-gradient-text">
              Cloud-Native Transformation
            </span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-muted-foreground font-body max-w-2xl text-base leading-relaxed"
          >
            From cloud strategy to hands-on implementation, MatrixKube
            Technologies delivers end-to-end expertise across the full cloud and
            DevSecOps lifecycle.
          </motion.p>
        </motion.div>

        {/* Service cards */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid md:grid-cols-2 gap-6"
        >
          {SERVICES.map((svc) => (
            <motion.div
              key={svc.id}
              variants={fadeUp}
              data-ocid={svc.ocid}
              className="relative rounded-xl bg-card border border-border mk-card-hover p-7 flex flex-col gap-5 overflow-hidden"
            >
              {/* Subtle bg accent */}
              <div className="absolute top-0 right-0 w-40 h-40 opacity-5 rounded-full blur-3xl bg-[oklch(0.60_0.16_232)]" />

              <div className="flex items-start gap-4">
                <div
                  className={`shrink-0 inline-flex h-12 w-12 items-center justify-center rounded-lg border border-[oklch(0.60_0.16_232/0.20)] ${svc.iconClass}`}
                >
                  <svc.icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-1.5">{svc.title}</h3>
                  <p className="text-muted-foreground font-body text-sm leading-relaxed">
                    {svc.description}
                  </p>
                </div>
              </div>

              <Separator className="bg-border/60" />

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                {svc.offerings.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm font-body text-muted-foreground"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-[oklch(0.62_0.14_220)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() =>
                    document
                      .querySelector("#contact")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[oklch(0.68_0.14_225)] hover:text-[oklch(0.78_0.14_220)] transition-colors"
                >
                  Discuss this service
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
      <div className="mk-section-divider absolute bottom-0 left-0 right-0" />
    </section>
  );
}

/* ── Training Section ────────────────────────────────────── */
const TRAINING_FORMATS = [
  {
    icon: Monitor,
    title: "Onsite Corporate Workshops",
    description:
      "Hands-on, in-person training at your premises. Custom-designed curriculum around your technology stack and team's specific skill gaps.",
    ocid: "training.item.1",
  },
  {
    icon: Globe,
    title: "Virtual Instructor-Led Sessions",
    description:
      "Live online training delivered by certified instructors via interactive virtual labs and real-time Q&A.",
    ocid: "training.item.2",
  },
  {
    icon: Settings,
    title: "Customized Enterprise Curriculum",
    description:
      "Fully tailored training programs aligned to your company's technology roadmap, toolchain, and business objectives.",
    ocid: "training.item.3",
  },
  {
    icon: Award,
    title: "Bootcamps & Certification Prep",
    description:
      "Intensive bootcamps preparing your team for CKA, CKAD, AWS, Azure, and GCP certification exams with practice labs.",
    ocid: "training.item.4",
  },
];

function TrainingSection() {
  return (
    <section id="training" className="relative py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="flex flex-col items-center text-center gap-4 mb-16"
        >
          <motion.p variants={fadeUp} className="mk-label-text">
            Corporate Training
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight max-w-3xl"
          >
            Training Programs Built for{" "}
            <span className="mk-gradient-text">Enterprise Teams</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-muted-foreground font-body max-w-xl leading-relaxed"
          >
            Real-world, hands-on training delivered by industry-certified
            practitioners. From cloud fundamentals to advanced DevSecOps — we
            meet your team where they are.
          </motion.p>
        </motion.div>

        {/* Training areas */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="mb-16"
        >
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { icon: Cloud, label: "AWS / Azure / GCP" },
              { icon: Container, label: "Kubernetes & Docker" },
              { icon: Code2, label: "DevOps & DevSecOps" },
              { icon: Layers, label: "Terraform & Ansible" },
              { icon: Rocket, label: "CI/CD Pipelines" },
              { icon: Lock, label: "Cloud Security" },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                variants={fadeUp}
                custom={i}
                className="flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-[oklch(0.60_0.16_232/0.30)] bg-[oklch(0.60_0.16_232/0.08)] text-sm font-body font-medium text-[oklch(0.78_0.10_230)]"
              >
                <item.icon className="h-4 w-4 shrink-0 text-[oklch(0.65_0.14_225)]" />
                {item.label}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Training formats */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {TRAINING_FORMATS.map((fmt) => (
            <motion.div
              key={fmt.title}
              variants={fadeUp}
              data-ocid={fmt.ocid}
              className="rounded-xl border border-border bg-card/60 p-6 mk-card-hover flex flex-col gap-4"
            >
              <div className="h-11 w-11 rounded-lg bg-[oklch(0.60_0.16_232/0.12)] border border-[oklch(0.60_0.16_232/0.22)] flex items-center justify-center">
                <fmt.icon className="h-5 w-5 text-[oklch(0.65_0.14_225)]" />
              </div>
              <div>
                <h3 className="font-bold text-sm mb-1.5 leading-snug">
                  {fmt.title}
                </h3>
                <p className="text-muted-foreground font-body text-xs leading-relaxed">
                  {fmt.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ── About / Why Choose Us ───────────────────────────────── */
const DIFFERENTIATORS = [
  {
    icon: Award,
    title: "Industry-Certified Experts",
    description:
      "AWS, Azure, GCP, CKA/CKAD certified professionals with deep hands-on experience across Fortune 500 enterprises.",
  },
  {
    icon: Rocket,
    title: "End-to-End Transformation",
    description:
      "We support your full cloud journey — from initial strategy and architecture through to operations and ongoing optimization.",
  },
  {
    icon: Server,
    title: "Proven Enterprise Track Record",
    description:
      "Over 200+ enterprise engagements across banking, healthcare, retail, and manufacturing sectors.",
  },
  {
    icon: BookOpen,
    title: "Hands-On Training Approach",
    description:
      "Real-world labs, live production scenarios, and certification-focused curriculum that drives measurable skill growth.",
  },
  {
    icon: Shield,
    title: "Security-First DevOps Mindset",
    description:
      "Security is never an afterthought. Every architecture, pipeline, and deployment is designed with DevSecOps principles baked in.",
  },
  {
    icon: Users,
    title: "Dedicated Partnership Model",
    description:
      "We work as an extension of your team — not just a vendor. Long-term relationships built on trust and measurable outcomes.",
  },
];

function AboutSection() {
  return (
    <section id="about" className="relative py-24 mk-mesh-bg">
      <div className="mk-section-divider absolute top-0 left-0 right-0" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid lg:grid-cols-2 gap-16 items-start"
        >
          {/* Left — text */}
          <div className="flex flex-col gap-6">
            <motion.p variants={fadeUp} className="mk-label-text">
              Why MatrixKube Technologies
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="text-3xl sm:text-4xl font-extrabold tracking-tight"
            >
              Your Trusted Partner in{" "}
              <span className="mk-gradient-text">Cloud Transformation</span>
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="text-muted-foreground font-body leading-relaxed"
            >
              MatrixKube Technologies brings together elite engineers,
              architects, and trainers who have delivered cloud-native
              transformations for enterprises across every major industry. We
              don't just consult — we build, implement, and empower your team
              with the knowledge to operate independently.
            </motion.p>
            <motion.p
              variants={fadeUp}
              className="text-muted-foreground font-body leading-relaxed"
            >
              Our security-first culture means every infrastructure design,
              CI/CD pipeline, and Kubernetes deployment is hardened from day
              one. We operate at the intersection of speed, reliability, and
              compliance.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-wrap gap-2 pt-2">
              {[
                "AWS Partner",
                "Azure Certified",
                "GCP Certified",
                "CKA/CKAD",
                "CNCF Member",
              ].map((cert) => (
                <Badge
                  key={cert}
                  variant="outline"
                  className="border-[oklch(0.60_0.16_232/0.35)] bg-[oklch(0.60_0.16_232/0.08)] text-[oklch(0.72_0.10_228)] font-body text-xs"
                >
                  {cert}
                </Badge>
              ))}
            </motion.div>
          </div>

          {/* Right — differentiators grid */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="grid sm:grid-cols-2 gap-4"
          >
            {DIFFERENTIATORS.map((d) => (
              <motion.div
                key={d.title}
                variants={fadeUp}
                className="rounded-lg border border-border bg-card/50 p-5 flex gap-3 mk-card-hover"
              >
                <div className="mt-0.5 shrink-0 h-8 w-8 rounded-md bg-[oklch(0.60_0.16_232/0.12)] border border-[oklch(0.60_0.16_232/0.22)] flex items-center justify-center">
                  <d.icon className="h-4 w-4 text-[oklch(0.65_0.14_225)]" />
                </div>
                <div>
                  <h3 className="font-bold text-sm mb-1 leading-snug">
                    {d.title}
                  </h3>
                  <p className="text-muted-foreground font-body text-xs leading-relaxed">
                    {d.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-px rounded-xl overflow-hidden border border-border bg-border/30"
        >
          {[
            { value: "200+", label: "Enterprise Clients" },
            { value: "500+", label: "Professionals Trained" },
            { value: "15+", label: "Years Combined Experience" },
            { value: "98%", label: "Client Satisfaction Rate" },
          ].map((stat) => (
            <motion.div
              key={stat.label}
              variants={fadeUp}
              className="bg-card/60 py-8 px-4 text-center"
            >
              <div className="text-3xl font-extrabold mk-gradient-text mb-1">
                {stat.value}
              </div>
              <div className="text-xs font-body text-muted-foreground">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
      <div className="mk-section-divider absolute bottom-0 left-0 right-0" />
    </section>
  );
}

/* ── Contact Section ─────────────────────────────────────── */
function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    message?: string;
  }>({});

  const mutation = useSubmitContactForm();

  const validate = () => {
    const e: typeof errors = {};
    if (!name.trim()) e.name = "Full name is required.";
    if (!email.trim()) e.email = "Work email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      e.email = "Please enter a valid email.";
    if (!message.trim()) e.message = "Message is required.";
    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    mutation.mutate({ name, email, company, message });
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setCompany("");
    setMessage("");
    setErrors({});
    mutation.reset();
  };

  return (
    <section id="contact" className="relative py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="flex flex-col items-center text-center gap-4 mb-16"
        >
          <motion.p variants={fadeUp} className="mk-label-text">
            Get in Touch
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight max-w-3xl"
          >
            Ready to Start Your{" "}
            <span className="mk-gradient-text">Cloud Journey?</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-muted-foreground font-body max-w-xl leading-relaxed"
          >
            Tell us about your infrastructure challenges and goals. Our
            architects will respond within one business day with a tailored
            approach.
          </motion.p>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid lg:grid-cols-5 gap-10"
        >
          {/* Info panel */}
          <motion.div
            variants={fadeUp}
            className="lg:col-span-2 flex flex-col gap-6"
          >
            <div className="rounded-xl border border-border bg-card/60 p-7 flex flex-col gap-6">
              <h3 className="font-bold text-lg">What to expect</h3>
              {[
                {
                  icon: Zap,
                  title: "Fast Response",
                  body: "Our team responds to every inquiry within one business day.",
                },
                {
                  icon: Users,
                  title: "Expert Consultation",
                  body: "You'll speak directly with a certified cloud architect, not a sales rep.",
                },
                {
                  icon: Shield,
                  title: "No Obligation",
                  body: "Initial consultation is completely free. No pressure, no hidden agenda.",
                },
                {
                  icon: Rocket,
                  title: "Custom Roadmap",
                  body: "We'll provide a tailored plan aligned to your specific goals and constraints.",
                },
              ].map((item) => (
                <div key={item.title} className="flex gap-3.5">
                  <div className="mt-0.5 h-8 w-8 shrink-0 rounded-md bg-[oklch(0.60_0.16_232/0.12)] border border-[oklch(0.60_0.16_232/0.22)] flex items-center justify-center">
                    <item.icon className="h-4 w-4 text-[oklch(0.65_0.14_225)]" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold mb-0.5">{item.title}</h4>
                    <p className="text-xs font-body text-muted-foreground leading-relaxed">
                      {item.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                "AWS Partner",
                "Azure Certified",
                "GCP Certified",
                "CKA/CKAD",
                "SOC 2",
              ].map((badge) => (
                <Badge
                  key={badge}
                  variant="outline"
                  className="border-border/80 bg-card/40 text-muted-foreground text-xs font-body"
                >
                  {badge}
                </Badge>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.div variants={fadeUp} className="lg:col-span-3">
            <div className="rounded-xl border border-border bg-card/60 p-7 sm:p-9">
              <AnimatePresence mode="wait">
                {mutation.isSuccess ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    data-ocid="contact.success_state"
                    className="flex flex-col items-center text-center gap-5 py-10"
                  >
                    <div className="h-16 w-16 rounded-full bg-[oklch(0.60_0.16_232/0.15)] border border-[oklch(0.60_0.16_232/0.30)] flex items-center justify-center">
                      <CheckCircle2 className="h-8 w-8 text-[oklch(0.65_0.14_225)]" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">
                        Message Received!
                      </h3>
                      <p className="text-sm font-body text-muted-foreground max-w-xs">
                        Thank you{name ? `, ${name}` : ""}! A MatrixKube expert
                        will reach out within one business day.
                      </p>
                    </div>
                    <Button
                      variant="outline"
                      className="border-border hover:border-[oklch(0.60_0.16_232/0.50)] font-body text-sm"
                      onClick={resetForm}
                    >
                      Send another message
                    </Button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="flex flex-col gap-5"
                  >
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <Label
                          htmlFor="contact-name"
                          className="text-sm font-semibold"
                        >
                          Full Name{" "}
                          <span className="text-[oklch(0.65_0.14_225)]">*</span>
                        </Label>
                        <Input
                          id="contact-name"
                          data-ocid="contact.name.input"
                          placeholder="Jane Smith"
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            setErrors((p) => ({ ...p, name: undefined }));
                          }}
                          className="bg-background/50 border-border focus:border-[oklch(0.60_0.16_232/0.60)] h-10 font-body text-sm"
                          aria-invalid={!!errors.name}
                          aria-describedby={
                            errors.name ? "contact-name-error" : undefined
                          }
                        />
                        {errors.name && (
                          <p
                            id="contact-name-error"
                            className="text-xs font-body text-destructive flex items-center gap-1 mt-0.5"
                          >
                            <AlertCircle className="h-3 w-3 shrink-0" />
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <Label
                          htmlFor="contact-email"
                          className="text-sm font-semibold"
                        >
                          Work Email{" "}
                          <span className="text-[oklch(0.65_0.14_225)]">*</span>
                        </Label>
                        <Input
                          id="contact-email"
                          data-ocid="contact.email.input"
                          type="email"
                          placeholder="jane@company.com"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            setErrors((p) => ({ ...p, email: undefined }));
                          }}
                          className="bg-background/50 border-border focus:border-[oklch(0.60_0.16_232/0.60)] h-10 font-body text-sm"
                          aria-invalid={!!errors.email}
                          aria-describedby={
                            errors.email ? "contact-email-error" : undefined
                          }
                        />
                        {errors.email && (
                          <p
                            id="contact-email-error"
                            className="text-xs font-body text-destructive flex items-center gap-1 mt-0.5"
                          >
                            <AlertCircle className="h-3 w-3 shrink-0" />
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <Label
                        htmlFor="contact-company"
                        className="text-sm font-semibold"
                      >
                        Company{" "}
                        <span className="text-muted-foreground text-xs font-normal">
                          (optional)
                        </span>
                      </Label>
                      <Input
                        id="contact-company"
                        data-ocid="contact.company.input"
                        placeholder="Acme Corporation"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        className="bg-background/50 border-border focus:border-[oklch(0.60_0.16_232/0.60)] h-10 font-body text-sm"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <Label
                        htmlFor="contact-message"
                        className="text-sm font-semibold"
                      >
                        Message{" "}
                        <span className="text-[oklch(0.65_0.14_225)]">*</span>
                      </Label>
                      <Textarea
                        id="contact-message"
                        data-ocid="contact.message.textarea"
                        placeholder="Tell us about your infrastructure, current challenges, and what you'd like to achieve…"
                        value={message}
                        onChange={(e) => {
                          setMessage(e.target.value);
                          setErrors((p) => ({ ...p, message: undefined }));
                        }}
                        rows={5}
                        className="bg-background/50 border-border focus:border-[oklch(0.60_0.16_232/0.60)] font-body text-sm resize-none"
                        aria-invalid={!!errors.message}
                        aria-describedby={
                          errors.message ? "contact-message-error" : undefined
                        }
                      />
                      {errors.message && (
                        <p
                          id="contact-message-error"
                          className="text-xs font-body text-destructive flex items-center gap-1 mt-0.5"
                        >
                          <AlertCircle className="h-3 w-3 shrink-0" />
                          {errors.message}
                        </p>
                      )}
                    </div>

                    {mutation.isError && (
                      <motion.div
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        data-ocid="contact.error_state"
                        className="flex items-center gap-2.5 rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm font-body text-destructive"
                      >
                        <AlertCircle className="h-4 w-4 shrink-0" />
                        Submission failed. Please try again or email us
                        directly.
                      </motion.div>
                    )}

                    <Button
                      type="submit"
                      data-ocid="contact.submit_button"
                      disabled={mutation.isPending}
                      className="mk-btn-primary h-11 font-body font-semibold rounded-lg w-full"
                    >
                      {mutation.isPending ? (
                        <>
                          <Loader2
                            data-ocid="contact.loading_state"
                            className="mr-2 h-4 w-4 animate-spin"
                          />
                          Sending…
                        </>
                      ) : (
                        <>
                          Send Message
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </>
                      )}
                    </Button>

                    <p className="text-center text-xs font-body text-muted-foreground">
                      We respond within 1 business day. Your information is kept
                      confidential.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ── Download Source Button ──────────────────────────────── */
function DownloadSourceButton() {
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">(
    "idle",
  );

  const handleDownload = async () => {
    setStatus("loading");
    try {
      await downloadSourceZip();
      setStatus("done");
      setTimeout(() => setStatus("idle"), 3000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3000);
    }
  };

  return (
    <button
      type="button"
      data-ocid="footer.download.button"
      onClick={handleDownload}
      disabled={status === "loading"}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[oklch(0.60_0.16_232/0.30)] text-[oklch(0.65_0.12_228)] hover:bg-[oklch(0.60_0.16_232/0.10)] transition-colors text-xs font-body font-medium disabled:opacity-60 disabled:cursor-not-allowed"
    >
      {status === "loading" ? (
        <>
          <Loader2 className="w-3 h-3 animate-spin" /> Preparing…
        </>
      ) : status === "done" ? (
        <>
          <CheckCircle2 className="w-3 h-3" /> Downloaded!
        </>
      ) : status === "error" ? (
        <>
          <AlertCircle className="w-3 h-3" /> Failed
        </>
      ) : (
        <>
          <Download className="w-3 h-3" /> Download Source (.zip)
        </>
      )}
    </button>
  );
}

/* ── Footer ──────────────────────────────────────────────── */
function Footer() {
  const year = new Date().getFullYear();

  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-border bg-[oklch(0.09_0.022_252)]">
      <div className="mk-section-divider absolute top-0 left-0 right-0" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <MatrixKubeLogo className="mb-4" />
            <p className="text-sm font-body text-muted-foreground max-w-xs leading-relaxed mb-5">
              Cloud Consulting • Kubernetes Implementation • DevSecOps Services
              • Corporate Training for modern enterprises.
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                "AWS Partner",
                "Azure Certified",
                "GCP Certified",
                "CNCF Member",
              ].map((b) => (
                <Badge
                  key={b}
                  variant="outline"
                  className="text-xs font-body border-border/50 text-muted-foreground"
                >
                  {b}
                </Badge>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h5 className="text-sm font-bold mb-4 text-foreground">Services</h5>
            <ul className="flex flex-col gap-2.5">
              {[
                "Cloud Consulting",
                "Kubernetes Implementation",
                "DevSecOps Services",
                "Corporate Training",
              ].map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    onClick={() => scrollTo("#services")}
                    className="text-sm font-body text-muted-foreground hover:text-[oklch(0.70_0.12_228)] transition-colors cursor-pointer text-left"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h5 className="text-sm font-bold mb-4 text-foreground">Company</h5>
            <ul className="flex flex-col gap-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <button
                    type="button"
                    onClick={() => scrollTo(link.href)}
                    className="text-sm font-body text-muted-foreground hover:text-[oklch(0.70_0.12_228)] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="bg-border/50 mb-6" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs font-body text-muted-foreground">
            © {year} MatrixKube Technologies. All rights reserved.{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== "undefined" ? window.location.hostname : "",
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[oklch(0.70_0.12_228)] transition-colors"
            >
              Built with ♥ using caffeine.ai
            </a>
          </p>
          <DownloadSourceButton />
        </div>
      </div>
    </footer>
  );
}

/* ── App ─────────────────────────────────────────────────── */
export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main>
        <HeroSection />
        <ServicesSection />
        <TrainingSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
