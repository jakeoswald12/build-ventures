"use client";

import Link from "next/link";
import { motion, type Variants } from "motion/react";
import { Button } from "@/bq/components/ui/button";
import { usePrefersReducedMotion } from "@/bq/lib/hooks/use-reduced-motion";

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

function OverviewContent() {
  const prefersReducedMotion = usePrefersReducedMotion();

  const containerVariants: Variants = prefersReducedMotion
    ? { hidden: {}, visible: { opacity: 1, transition: { duration: 0 } } }
    : {
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            delayChildren: 0.3,
            staggerChildren: 0.15,
          },
        },
      };

  const itemVariants: Variants = prefersReducedMotion
    ? { hidden: {}, visible: { opacity: 1, y: 0, transition: { duration: 0 } } }
    : {
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.8, ease: "easeOut" },
        },
      };

  return (
    <div className="min-h-screen bg-bg-base text-ink">
      <section className="mx-auto flex min-h-screen max-w-[1240px] items-center px-[clamp(20px,4vw,48px)] py-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full border-t border-ink pt-6"
        >
          <motion.p
            variants={itemVariants}
            className="mb-[clamp(20px,3vw,36px)] text-sm text-faint"
          >
            Builder&rsquo;s Quotient
          </motion.p>

          <motion.h1
            variants={itemVariants}
            className="max-w-[14ch] font-display text-[clamp(44px,8vw,112px)] font-semibold leading-[0.9] tracking-[-0.055em] text-ink"
          >
            What to Expect
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-[clamp(24px,3vw,40px)] max-w-[44ch] text-[clamp(18px,1.6vw,21px)] leading-[1.45] text-body"
          >
            Start with three practice questions. Then talk through four
            decisions on camera: two problems to solve and two opportunities
            to spot. Each has three questions.
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="mt-8 border-t border-border pt-4 text-sm font-medium tabular-nums text-ink"
          >
            Allow 35 minutes &middot; Camera and microphone required
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="mt-4 max-w-[62ch] text-sm leading-relaxed text-body"
          >
            You&rsquo;ll need an email address and a US phone number to get
            your results. You must be 13 or older. If you&rsquo;re under 18,
            get permission from a parent or guardian before you start.
          </motion.p>
          <motion.p
            variants={itemVariants}
            className="mt-4 max-w-[62ch] text-sm leading-relaxed text-body"
          >
            Practice is recorded but unscored. If you agree to continue after
            practice, those clips are uploaded too. During the four scenarios
            we log response times, tab switches and attempts to copy text.{" "}
            <Link className="underline underline-offset-2" href="/bq/privacy" target="_blank" rel="noopener noreferrer">
              How recordings are used
            </Link>
          </motion.p>

          <motion.div variants={itemVariants} className="mt-8">
            <Button as={Link} href="/bq/assess/setup" size="lg">
              Check camera and microphone
            </Button>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}

export { OverviewContent };
