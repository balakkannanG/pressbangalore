import React, { useEffect, useRef, useState } from "react";
import { Award, Eye, Printer, UsersRound } from "lucide-react";

const baseTrustMetrics = [
  {
    value: 25,
    suffix: "+",
    label: "Years of experience",
    detail: "Printing expertise you can rely on",
    icon: Award,
  },
  {
    value: 12000,
    suffix: "+",
    label: "Clients served",
    detail: "Businesses who trust our team",
    icon: UsersRound,
  },
  {
    value: 17,
    suffix: " Lakh+",
    label: "Prints delivered",
    detail: "Ideas brought to life in print",
    icon: Printer,
  },
];

let fallbackSessionId;

const getVisitSessionId = () => {
  try {
    let sessionId = sessionStorage.getItem("pressbangalore-visit-id");
    if (!sessionId) {
      sessionId =
        typeof crypto !== "undefined" && crypto.randomUUID
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
      sessionStorage.setItem("pressbangalore-visit-id", sessionId);
    }
    return sessionId;
  } catch {
    fallbackSessionId =
      fallbackSessionId ||
      `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    return fallbackSessionId;
  }
};

function CountUp({ target, started, suffix }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!Number.isFinite(target)) return undefined;

    if (!started) {
      setCount(0);
      return undefined;
    }

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion) {
      setCount(target);
      return undefined;
    }

    const duration = 1600;
    let frameId;
    let startTime;

    const animate = (timestamp) => {
      if (startTime === undefined) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easedProgress = 1 - (1 - progress) ** 4;
      setCount(Math.round(target * easedProgress));

      if (progress < 1) {
        frameId = window.requestAnimationFrame(animate);
      }
    };

    frameId = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(frameId);
  }, [started, target]);

  return (
    <>
      {Number.isFinite(target) ? new Intl.NumberFormat("en-IN").format(count) : "—"}
      {Number.isFinite(target) ? suffix : ""}
    </>
  );
}

export default function TrustSection() {
  const sectionRef = useRef(null);
  const [started, setStarted] = useState(false);
  const [totalVisits, setTotalVisits] = useState(null);
  const [visitCountError, setVisitCountError] = useState(false);

  useEffect(() => {
    let active = true;
    const sessionId = getVisitSessionId();
    const updateCount = (count) => {
      if (!Number.isFinite(count)) return;
      setTotalVisits((current) =>
        current === null ? count : Math.max(current, count),
      );
      setVisitCountError(false);
    };

    const refreshCount = () =>
      fetch("/api/visitors/count")
        .then((response) => {
          if (!response.ok) throw new Error(`Visit counter returned ${response.status}`);
          return response.json();
        })
        .then((data) => {
          if (active) updateCount(data.count);
        })
        .catch((error) => {
          console.error("Could not load the website visit count.", error);
          if (active) setVisitCountError(true);
        });

    fetch("/api/visitors/visit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId }),
    })
      .then((response) => {
        if (!response.ok) throw new Error(`Visit counter returned ${response.status}`);
        return response.json();
      })
      .then((data) => {
        if (active) updateCount(data.count);
      })
      .catch((error) => {
        console.error("Could not update the website visit count.", error);
        if (active) setVisitCountError(true);
      });

    const countInterval = window.setInterval(refreshCount, 15000);

    return () => {
      active = false;
      window.clearInterval(countInterval);
    };
  }, []);

  useEffect(() => {
    if (!sectionRef.current) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setStarted(entry.isIntersecting);
      },
      { threshold: 0.25 },
    );

    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="relative overflow-hidden bg-[#FFF2D7] px-8 py-[78px] text-[#20263a] max-md:px-5 max-md:py-[58px] max-sm:px-[15px]"
      ref={sectionRef}
      aria-labelledby="trust-heading"
    >
      <div className="pointer-events-none absolute -left-24 top-8 h-64 w-64 rounded-full bg-[#FFB40D]/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-64 w-64 rounded-full bg-[#FFB40D]/15 blur-3xl" />
      <div className="relative mx-auto max-w-[1160px]">
        <div className="mx-auto mb-9 max-w-[710px] text-center max-md:mb-7">
          <span className="inline-flex rounded-full border border-[#FFB40D]/50 bg-white/75 px-3 py-[7px] text-[9px] font-extrabold uppercase tracking-[1.2px] text-[#9A6500] shadow-sm">
            Experience you can count on
          </span>
          <h2
            className="mt-4 font-heading text-[clamp(29px,3.5vw,42px)] font-extrabold leading-[1.14] tracking-[-1.5px] text-[#20263a] max-md:text-[32px] max-sm:text-[28px]"
            id="trust-heading"
          >
            Printing Excellence{" "}
            <span className="text-[#66423A]">
              Built on Trust
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-[650px] text-[13px] leading-[1.8] text-black font-bold max-md:text-[12px]">
            Great printing starts with experience and a commitment to quality.
            We&apos;re proud to help businesses bring their ideas to life, one
            print at a time.
          </p>
        </div>

        <div className="grid grid-cols-4 gap-4 max-lg:grid-cols-2 max-[600px]:grid-cols-2">
          {[
            ...baseTrustMetrics,
            {
              value: totalVisits,
              suffix: "",
              label: "Website visits",
              detail:
                visitCountError && totalVisits === null
                  ? "Visit count unavailable"
                  : "Total visits, updated automatically",
              icon: Eye,
            },
          ].map(({ value, suffix, label, detail, icon: Icon }, index) => (
            <article
              className="group relative isolate overflow-hidden rounded-2xl border border-white/90 bg-gradient-to-br from-white via-[#fffaf0] to-[#ffedc2] p-6 text-center shadow-[0_16px_35px_#8a5a001f,0_3px_8px_#20263a18] transition duration-300 hover:-translate-y-1 hover:border-[#FFB40D]/60 hover:shadow-[0_22px_46px_#8a5a0033,0_5px_12px_#20263a20] max-md:p-5"
              key={label}
            >
              <span className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-1 bg-gradient-to-r from-[#D98B00] via-[#FFB40D] to-[#FFD166]" />
              {/* <span className="absolute right-4 top-3 font-heading text-5xl font-extrabold leading-none text-[#9A6500]/[.06]">
                0{index + 1}
              </span> */}
              <span className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-[#D98B00] to-[#FFB40D] text-white shadow-[0_7px_16px_#FFB40D45] transition group-hover:scale-105 group-hover:shadow-[0_10px_20px_#FFB40D55]">
                <Icon size={22} strokeWidth={1.8} />
              </span>
              <p className="mt-4 font-heading text-[clamp(34px,4vw,48px)] font-extrabold leading-none tracking-[-1.5px] text-[#20263a] tabular-nums">
                <CountUp target={value} suffix={suffix} started={started} />
              </p>
              <h3 className="mt-3 font-heading text-[13px] font-extrabold text-[#9A6500]">
                {label}
              </h3>
              <p className="mt-1.5 text-[10px] leading-[1.6] text-[#596174]">
                {detail}
              </p>
            </article>
          ))}
        </div>

        <p className="mx-auto mt-6 max-w-[800px] text-center text-[14px] leading-[1.75] text-black font-bold max-sm:text-[10px]">
          Trusted by 1,200+ businesses for reliable printing, consistent
          quality, and professional results that bring their brands to life.
        </p>
      </div>
    </section>
  );
}
