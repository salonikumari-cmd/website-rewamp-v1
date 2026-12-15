/**
 * SuprGTM Production Frontend Script
 * Powers all interactive sections on the Homepage and all connecting pages.
 */
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    /* ----------------------------------------------------------------------
       1. Cursor-Following Soft Light on Dark Buttons
       ---------------------------------------------------------------------- */
    document.addEventListener(
      "pointermove",
      function (e) {
        const btn =
          e.target && e.target.closest
            ? e.target.closest(".cta, .tcta, .qbtn, .fbig")
            : null;
        if (btn) {
          const r = btn.getBoundingClientRect();
          btn.style.setProperty("--mx", e.clientX - r.left + "px");
          btn.style.setProperty("--my", e.clientY - r.top + "px");
        }
      },
      { passive: true }
    );

    /* ----------------------------------------------------------------------
       2. Mobile Menu Drawer
       ---------------------------------------------------------------------- */
    const mobDrawer = document.getElementById("mob-drawer");
    document.querySelectorAll(".hxmenu, [data-open-menu]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (mobDrawer) mobDrawer.classList.add("open");
      });
    });
    document.querySelectorAll("[data-close-menu]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (mobDrawer) mobDrawer.classList.remove("open");
      });
    });
    if (mobDrawer) {
      mobDrawer.addEventListener("click", (e) => {
        if (e.target === mobDrawer) mobDrawer.classList.remove("open");
      });
    }

    /* ----------------------------------------------------------------------
       3. Sticky Floating Navbar + Scroll-Driven Sections (Problem & Fan)
       ---------------------------------------------------------------------- */
    const stickyHeader = document.getElementById("sticky-header");
    const stickyNav = document.getElementById("sticky-navbar");
    const probSec = document.getElementById("prob-sec");
    const probBar = document.getElementById("prob-bar");
    const fanEl = document.getElementById("why-fan");
    let lastY = window.scrollY;
    let miniMode = false;
    let activeProb = 0;

    function setProblemStep(idx, progressPct) {
      activeProb = idx;
      document.querySelectorAll("[data-prob-btn]").forEach((btn, i) => {
        const on = i === idx;
        btn.style.background = on ? "rgba(255,255,255,.92)" : "rgba(255,255,255,.4)";
        btn.style.borderColor = on ? "rgba(11,61,46,.18)" : "rgba(255,255,255,.8)";
        const num = btn.querySelector(".pnum");
        if (num) {
          num.style.background = on ? "#0B3D2E" : "rgba(11,61,46,.08)";
          num.style.color = on ? "#fff" : "#0B3D2E";
        }
        const desc = btn.querySelector("[data-prob-desc]");
        if (desc) {
          desc.style.maxHeight = on ? "120px" : "0px";
          desc.style.opacity = on ? "1" : "0";
        }
      });

      document.querySelectorAll("[data-prob-card]").forEach((card, i) => {
        const on = i === idx;
        const dir = i < idx ? -1 : 1;
        const doc = card.querySelector(".doc");
        if (doc) {
          doc.style.opacity = on ? "1" : "0";
          doc.style.transform = on ? "translateY(0)" : `translateY(${dir * 40}px)`;
        }
        card.querySelectorAll(".pill").forEach((pill) => {
          pill.style.opacity = on ? "1" : "0";
          pill.style.transform = on ? "translateY(0)" : `translateY(${dir * 16}px)`;
        });
      });

      if (probBar && typeof progressPct === "number") {
        probBar.style.width = Math.round(progressPct * 100) + "%";
      }
    }

    document.querySelectorAll("[data-prob-btn]").forEach((btn, i) => {
      btn.addEventListener("click", () => {
        setProblemStep(i, (i + 0.5) / 3);
        if (probSec) {
          const top = probSec.getBoundingClientRect().top + window.scrollY;
          const span = Math.max(0, probSec.offsetHeight - window.innerHeight);
          if (span > 20) {
            window.scrollTo({ top: top + (span * (i + 0.5)) / 3, behavior: "smooth" });
          }
        }
      });
    });

    if (document.querySelector("[data-prob-btn]")) {
      setProblemStep(0, 0.16);
    }

    function onScroll() {
      const y = window.scrollY;
      const threshold = document.body.dataset.subpage === "true" ? 280 : 560;
      const showNav = y > threshold;
      const down = y > lastY + 2;
      const up = y < lastY - 2;
      if (down && y > 860) miniMode = true;
      else if (up) miniMode = false;
      lastY = y;

      if (stickyHeader && stickyNav) {
        stickyHeader.style.opacity = showNav ? "1" : "0";
        stickyHeader.style.transform = showNav ? "translateY(0)" : "translateY(-24px)";
        stickyHeader.style.pointerEvents = showNav ? "auto" : "none";
        stickyNav.classList.toggle("mini", miniMode);
      }

      if (fanEl) {
        const fr = fanEl.getBoundingClientRect();
        const vh = window.innerHeight;
        const isOpen = fr.top < vh * 0.45 && fr.bottom > vh * 0.35;
        fanEl.classList.toggle("open", isOpen);
      }

      if (probSec) {
        const r = probSec.getBoundingClientRect();
        const span = Math.max(1, r.height - window.innerHeight);
        if (span > 50) {
          const p = Math.min(1, Math.max(0, -r.top / span));
          const step = Math.min(2, Math.floor(p * 3));
          setProblemStep(step, p);
        }
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    /* ----------------------------------------------------------------------
       4. AE Selling Hours Reclaimed Toggle
       ---------------------------------------------------------------------- */
    const reclaimedEl = document.getElementById("reclaimed-num");
    const teamBtns = document.querySelectorAll("[data-team-size]");
    teamBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const size = Number(btn.getAttribute("data-team-size")) || 3;
        teamBtns.forEach((b) => {
          const active = b === btn;
          b.style.background = active ? "#FFFFFF" : "rgba(255,255,255,.08)";
          b.style.color = active ? "#121A17" : "rgba(255,255,255,.75)";
        });
        if (reclaimedEl) reclaimedEl.textContent = 18 * size + " hrs";
      });
    });

    /* ----------------------------------------------------------------------
       5. Real-Time Signals & Industry Live Simulator
       ---------------------------------------------------------------------- */
    const IND_DATA = [
      {
        label: "Cybersecurity",
        buyers: "CTOs, CISOs and IT Directors",
        who: "CISO, 400-person FinTech",
        sig: "Posted about preparing for a SOC 2 audit",
        msg: '"Saw your SOC 2 post, how are vendor reviews going this quarter?"',
        when: "Tue, 11:00 AM, 30 min",
        pain: "Audit deadlines",
        ctx: "Series B, entering 2 new markets",
        talk: "Vendor risk reviews"
      },
      {
        label: "HR Software",
        buyers: "HR Managers and HR Directors",
        who: "HR Director, 1,200-person retail chain",
        sig: "Commented on frontline attrition",
        msg: '"Your note on frontline attrition stood out, is onboarding the bottleneck?"',
        when: "Wed, 3:00 PM, 30 min",
        pain: "Frontline attrition",
        ctx: "Opening 40 new stores",
        talk: "Faster onboarding"
      },
      {
        label: "EdTech",
        buyers: "Principals and Education Administrators",
        who: "Principal, 6-campus school group",
        sig: "Announced a digital learning rollout",
        msg: '"Congrats on the rollout, how are teachers preparing content for it?"',
        when: "Thu, 10:30 AM, 30 min",
        pain: "Teacher workload",
        ctx: "New academic session",
        talk: "Ready-made content"
      },
      {
        label: "CRM / SaaS",
        buyers: "Sales Managers and Revenue Heads",
        who: "Head of Revenue, 250-person SaaS",
        sig: "Engaged with posts on forecast accuracy",
        msg: '"Noticed your interest in forecasting, where does pipeline data break today?"',
        when: "Mon, 2:00 PM, 30 min",
        pain: "Forecast misses",
        ctx: "New VP Sales hired",
        talk: "Pipeline hygiene"
      },
      {
        label: "Consulting & IT Services",
        buyers: "Business Owners and Management Teams",
        who: "Managing Director, 300-person IT firm",
        sig: "Posted about expanding into the UK",
        msg: '"Saw the UK expansion news, who is leading outbound there?"',
        when: "Fri, 12:00 PM, 30 min",
        pain: "No UK pipeline yet",
        ctx: "New London office",
        talk: "Outbound in a new market"
      }
    ];

    const indBtns = document.querySelectorAll("[data-ind-idx]");
    const feedBox = document.getElementById("sim-phone-feed");
    const briefBox = document.getElementById("sim-ae-brief");
    let curInd = 0;
    let userPickedInd = false;

    function renderIndustrySim(idx) {
      curInd = idx;
      const d = IND_DATA[idx];
      if (!d) return;

      indBtns.forEach((b, i) => {
        const on = i === idx;
        b.setAttribute("aria-selected", on ? "true" : "false");
        b.style.background = on ? "#fff" : "transparent";
        b.style.boxShadow = on
          ? "0 1px 3px rgba(19,23,30,.1), 0 8px 20px -12px rgba(19,23,30,.3)"
          : "none";
        const bar = b.querySelector(".sgbar");
        if (bar) {
          bar.style.transition = "none";
          bar.style.transform = "scaleX(0)";
          if (on) {
            requestAnimationFrame(() => {
              requestAnimationFrame(() => {
                bar.style.transition = userPickedInd ? "transform .4s ease" : "transform 7s linear";
                bar.style.transform = "scaleX(1)";
              });
            });
          }
        }
      });

      if (feedBox) {
        feedBox.innerHTML = `
          <div class="phn" style="animation-delay:.1s"><div class="phh"><span>Signal detected</span><em>now</em></div><p>${d.sig}</p></div>
          <div class="phn" style="animation-delay:.35s"><div class="phh"><span>Message sent</span><em>2 min</em></div><p>${d.msg}</p></div>
          <div class="phn" style="animation-delay:.6s"><div class="phh"><span>Reply received</span><em>1 h</em></div><p>"Happy to chat. Does next week work?"</p></div>
          <div class="phn ok" style="animation-delay:.85s"><div class="phh"><span>Meeting booked</span><em>1 h</em></div><p>${d.when}</p></div>
        `;
      }

      if (briefBox) {
        briefBox.innerHTML = `
          <div class="sgbrief">
            <div class="sgwhen">${d.when}</div>
            <div class="sgwho">${d.who}</div>
            <dl class="sgdl">
              <div style="animation-delay:.15s"><dt>Signal</dt><dd>${d.sig}</dd></div>
              <div style="animation-delay:.25s"><dt>Pain point</dt><dd>${d.pain}</dd></div>
              <div style="animation-delay:.35s"><dt>Context</dt><dd>${d.ctx}</dd></div>
              <div style="animation-delay:.45s"><dt>Talking point</dt><dd>${d.talk}</dd></div>
            </dl>
            <div class="sgok" style="animation-delay:.55s">
              <span><svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"></path></svg></span>
              Pre-call brief attached
            </div>
          </div>
        `;
      }
    }

    if (indBtns.length > 0) {
      indBtns.forEach((b, i) => {
        b.addEventListener("click", () => {
          userPickedInd = true;
          renderIndustrySim(i);
        });
      });
      renderIndustrySim(0);
      setInterval(() => {
        if (!userPickedInd) {
          renderIndustrySim((curInd + 1) % IND_DATA.length);
        }
      }, 7000);
    }

    /* ----------------------------------------------------------------------
       6. Interactive 3D Globe Client Map
       ---------------------------------------------------------------------- */
    const CLIENTS = [
      {
        n: "1",
        name: "Client Name 1",
        meta: "Cybersecurity SaaS · US · Series B",
        ch: "AEs spent half their week manually researching security accounts and CISOs.",
        did: "Signal-led CISO targeting, verified enrichment, Social Intelligence outreach & Pre-Call Briefs.",
        m1: "[00]",
        m2: "[00%]",
        m3: "[00]",
        href: "customers.html#client-1",
        arc: "M979.2 579.2 Q535.4 71.9 91.6 307.3"
      },
      {
        n: "2",
        name: "Client Name 2",
        meta: "EdTech Platform · UK & EMEA · Growth",
        ch: "Founder-led sales could not scale personalized outreach across hundreds of school leaders.",
        did: "Segmented school mapping, verified Principal outreach and briefed calendar handoffs.",
        m1: "[00]",
        m2: "[00%]",
        m3: "[00]",
        href: "customers.html#client-2",
        arc: "M979.2 579.2 Q684.0 245.5 388.7 404.4"
      },
      {
        n: "3",
        name: "Client Name 3",
        meta: "IT Services & Cloud · Europe · 300+ team",
        ch: "Replaced a slow outsourced SDR agency that took 6 weeks to ramp with generic templates.",
        did: "Launched in 6 days tracking regional expansion triggers and booking 5-point vetted calls.",
        m1: "[00]",
        m2: "[00%]",
        m3: "[00]",
        href: "customers.html#client-3",
        arc: "M979.2 579.2 Q704.4 204.4 429.5 316.9"
      },
      {
        n: "4",
        name: "Client Name 4",
        meta: "HR Software · Mid-Market · 200+ team",
        ch: "Needed to reach HR Directors right at multi-role hiring inflection points.",
        did: "Live hiring-surge tracking paired with 1-to-1 LinkedIn & Email engagement.",
        m1: "[00]",
        m2: "[00%]",
        m3: "[00]",
        href: "customers.html#client-4",
        arc: "M979.2 579.2 Q743.6 228.4 508.0 311.2"
      },
      {
        n: "5",
        name: "Client Name 5",
        meta: "B2B Revenue SaaS · APAC · Seed+",
        ch: "Burned by a DIY AI SDR tool that required weekly babysitting and risked domain health.",
        did: "Fully managed domain-safe infrastructure, social-signal copy and human-vetted bookings.",
        m1: "[00]",
        m2: "[00%]",
        m3: "[00]",
        href: "customers.html#client-5",
        arc: "M979.2 579.2 Q907.2 480.6 835.1 509.9"
      }
    ];

    const globeArcWrap = document.getElementById("globe-arc-wrap");
    const globeDetail = document.getElementById("globe-detail");
    const clientTriggers = document.querySelectorAll("[data-client-idx]");

    function selectClient(idx) {
      const c = CLIENTS[idx];
      if (!c) return;

      document.querySelectorAll("[data-client-pin]").forEach((pin, i) => {
        const on = i === idx;
        pin.setAttribute("aria-pressed", on ? "true" : "false");
        pin.style.background = on ? "#0B3D2E" : "#fff";
        pin.style.color = on ? "#fff" : "#0B3D2E";
        pin.style.borderColor = on ? "#0B3D2E" : "rgba(11,61,46,.35)";
        pin.style.boxShadow = on
          ? "0 0 0 8px rgba(11,61,46,.14)"
          : "0 6px 14px -6px rgba(22,25,29,.4)";
      });

      document.querySelectorAll("[data-client-num]").forEach((btn, i) => {
        const on = i === idx;
        btn.setAttribute("aria-pressed", on ? "true" : "false");
        btn.style.background = on ? "#0B3D2E" : "#fff";
        btn.style.color = on ? "#fff" : "#0B3D2E";
        btn.style.borderColor = on ? "#0B3D2E" : "rgba(11,61,46,.35)";
      });

      if (globeArcWrap) {
        globeArcWrap.innerHTML = `<svg class="globe" viewBox="0 0 1000 660" aria-hidden="true" style="pointer-events:none"><path class="garc2" d="${c.arc}" fill="none" stroke="#1F7A5A" stroke-width="2.6" stroke-linecap="round"></path></svg>`;
      }

      if (globeDetail) {
        globeDetail.innerHTML = `
          <div class="gdet">
            <div style="display:flex;align-items:center;gap:14px">
              <div style="width:56px;height:56px;border-radius:16px;background:#E3EFE9;font:500 9px 'Inter Tight',sans-serif;color:#5F646C;display:flex;align-items:center;justify-content:center;flex:none">Logo</div>
              <div>
                <div style="font:600 22px 'Inter Tight',sans-serif;letter-spacing:-.02em;color:#16191D">${c.name}</div>
                <div style="font:500 14px 'Inter Tight',sans-serif;color:#5F646C;margin-top:4px">${c.meta}</div>
              </div>
            </div>
            <div class="grows">
              <div><span class="gk">Challenge</span><span class="gv">${c.ch}</span></div>
              <div><span class="gk">What we did</span><span class="gv">${c.did}</span></div>
            </div>
            <div class="gstats">
              <div><div class="gsn">${c.m1}</div><div class="gsl">Meetings booked</div></div>
              <div><div class="gsn">${c.m2}</div><div class="gsl">Reply rate</div></div>
              <div><div class="gsn">${c.m3}</div><div class="gsl">Days to first meeting</div></div>
            </div>
            <a class="cta" href="${c.href}" style="margin-top:28px;min-height:52px;font-size:15px;padding:0 10px 0 22px;align-self:flex-start">
              Read the full case study
              <span class="cta-i" style="width:32px;height:32px"><svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h10v10M7 17 17 7"></path></svg></span>
            </a>
          </div>
        `;
      }
    }

    if (clientTriggers.length > 0) {
      clientTriggers.forEach((el) => {
        el.addEventListener("click", () => {
          selectClient(Number(el.getAttribute("data-client-idx")) || 0);
        });
      });
      selectClient(0);
    }

    /* ----------------------------------------------------------------------
       7. Engagement Model Toggle (Option 1 vs Option 2)
       ---------------------------------------------------------------------- */
    const egInd = document.getElementById("eg-ind");
    const egBtns = document.querySelectorAll("[data-eg-tab]");
    const egPanel0 = document.getElementById("eg-panel-0");
    const egPanel1 = document.getElementById("eg-panel-1");

    egBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-eg-tab")) || 0;
        if (egInd) egInd.style.transform = idx === 0 ? "translateX(0%)" : "translateX(100%)";
        egBtns.forEach((b, i) => {
          const on = i === idx;
          b.setAttribute("aria-selected", on ? "true" : "false");
          b.style.color = on ? "#fff" : "#16191D";
        });
        if (egPanel0 && egPanel1) {
          egPanel0.style.display = idx === 0 ? "contents" : "none";
          egPanel1.style.display = idx === 1 ? "contents" : "none";
        }
      });
    });

    /* ----------------------------------------------------------------------
       8. Smooth Grid-Row FAQ Accordion
       ---------------------------------------------------------------------- */
    document.querySelectorAll(".fqi").forEach((item) => {
      const btn = item.querySelector(".fqb");
      const ans = item.querySelector(".fqa");
      const rotBar = item.querySelector("[data-fq-rot]");
      if (!btn || !ans) return;

      btn.addEventListener("click", () => {
        const open = btn.getAttribute("aria-expanded") === "true";
        // Close siblings
        item.parentElement.querySelectorAll(".fqi").forEach((other) => {
          const ob = other.querySelector(".fqb");
          const oa = other.querySelector(".fqa");
          const orot = other.querySelector("[data-fq-rot]");
          if (ob && oa) {
            ob.setAttribute("aria-expanded", "false");
            oa.style.gridTemplateRows = "0fr";
            oa.style.opacity = "0";
            if (orot) orot.style.transform = "rotate(90deg)";
          }
        });

        if (!open) {
          btn.setAttribute("aria-expanded", "true");
          ans.style.gridTemplateRows = "1fr";
          ans.style.opacity = "1";
          if (rotBar) rotBar.style.transform = "rotate(0deg)";
        }
      });
    });

    /* ----------------------------------------------------------------------
       9. Cal.com 3-Step Interactive Strategy Call Scheduler
       ---------------------------------------------------------------------- */
    document.querySelectorAll("[data-scheduler]").forEach((sched) => {
      let selDay = 14;
      let selSlotIdx = -1;
      let use12h = false;
      const SLOTS_24 = ["10:00", "10:30", "11:00", "11:30", "14:00", "14:30", "15:00", "16:30"];
      const SLOTS_12 = ["10:00 am", "10:30 am", "11:00 am", "11:30 am", "2:00 pm", "2:30 pm", "3:00 pm", "4:30 pm"];
      const DOWS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      const DOWL = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

      const stepCal = sched.querySelector("[data-step='cal']");
      const stepForm = sched.querySelector("[data-step='form']");
      const stepDone = sched.querySelector("[data-step='done']");
      const daysGrid = sched.querySelector("[data-days-grid]");
      const dayTitle = sched.querySelector("[data-day-title]");
      const slotsList = sched.querySelector("[data-slots-list]");
      const longDates = sched.querySelectorAll("[data-long-date]");
      const timeRanges = sched.querySelectorAll("[data-time-range]");
      const fmtToggles = sched.querySelectorAll("[data-fmt]");

      function ordinal(n) {
        if (n % 10 === 1 && n !== 11) return n + "st";
        if (n % 10 === 2 && n !== 12) return n + "nd";
        if (n % 10 === 3 && n !== 13) return n + "rd";
        return n + "th";
      }

      function endTime24(t) {
        const parts = t.split(":").map(Number);
        const mins = parts[0] * 60 + parts[1] + 30;
        return (
          String(Math.floor(mins / 60)).padStart(2, "0") +
          ":" +
          String(mins % 60).padStart(2, "0")
        );
      }

      function showStep(name) {
        sched.classList.toggle("is-step-form", name === "form");
        sched.classList.toggle("is-step-done", name === "done");
        if (stepCal) stepCal.style.display = name === "cal" ? "grid" : "none";
        if (stepForm) stepForm.style.display = name === "form" ? "grid" : "none";
        if (stepDone) stepDone.style.display = name === "done" ? "flex" : "none";
      }

      function renderCalendar() {
        if (!daysGrid) return;
        let html = DOWS.map((w) => `<div class="bkdow">${w}</div>`).join("");
        for (let k = 0; k < 35; k++) {
          const n = k - 1; // Dec 2026 starts on Tuesday (index 2 -> k=2 -> n=1)
          const ok = n >= 1 && n <= 31;
          const dow = k % 7;
          const avail = ok && n >= 14 && dow > 0 && dow < 6;
          const sel = n === selDay;
          const bg = avail ? "#E9ECEE" : "transparent";
          const fg = avail ? "#16191D" : "#9AA0A6";
          const vis = ok ? "visible" : "hidden";
          const cur = avail ? "pointer" : "default";
          html += `<button type="button" class="bkd${sel ? " is-sel" : ""}" data-day="${n}" data-avail="${avail}" style="background:${bg};color:${fg};visibility:${vis};cursor:${cur}">${ok ? n : ""}</button>`;
        }
        daysGrid.innerHTML = html;

        daysGrid.querySelectorAll("[data-avail='true']").forEach((b) => {
          b.addEventListener("click", () => {
            selDay = Number(b.getAttribute("data-day"));
            selSlotIdx = -1;
            renderCalendar();
          });
        });

        const dowIdx = (selDay + 1) % 7;
        if (dayTitle) dayTitle.textContent = `${DOWS[dowIdx]} ${ordinal(selDay)}`;

        if (slotsList) {
          const arr = use12h ? SLOTS_12 : SLOTS_24;
          slotsList.innerHTML = arr
            .map((t, idx) => {
              const on = idx === selSlotIdx;
              return `<button type="button" class="bkslot${on ? " is-sel" : ""}" data-slot="${idx}" style="background:#fff;color:#16191D;border-color:#E2E5E8">${t}</button>`;
            })
            .join("");

          slotsList.querySelectorAll("[data-slot]").forEach((sb) => {
            sb.addEventListener("click", () => {
              selSlotIdx = Number(sb.getAttribute("data-slot"));
              const longStr = `${DOWL[(selDay + 1) % 7]}, December ${selDay}, 2026`;
              const rangeStr = `${SLOTS_24[selSlotIdx]} - ${endTime24(SLOTS_24[selSlotIdx])}`;
              longDates.forEach((el) => (el.textContent = longStr));
              timeRanges.forEach((el) => (el.textContent = rangeStr));
              showStep("form");
            });
          });
        }
      }

      fmtToggles.forEach((ft) => {
        ft.addEventListener("click", () => {
          use12h = ft.getAttribute("data-fmt") === "12h";
          fmtToggles.forEach((x) =>
            x.classList.toggle("on", (x.getAttribute("data-fmt") === "12h") === use12h)
          );
          renderCalendar();
        });
      });

      const backBtn = sched.querySelector("[data-bk-back]");
      const confirmBtn = sched.querySelector("[data-bk-confirm]");
      const resetBtn = sched.querySelector("[data-bk-reset]");

      if (backBtn) backBtn.addEventListener("click", () => showStep("cal"));
      if (confirmBtn) confirmBtn.addEventListener("click", () => showStep("done"));
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          selSlotIdx = -1;
          renderCalendar();
          showStep("cal");
        });
      }

      renderCalendar();
      showStep("cal");
    });

    /* ----------------------------------------------------------------------
       10. Category Filter Bars (/customers & /founding-team)
       ---------------------------------------------------------------------- */
    document.querySelectorAll("[data-filter-bar]").forEach((bar) => {
      const targetGridId = bar.getAttribute("data-filter-bar");
      const grid = document.getElementById(targetGridId);
      if (!grid) return;

      const pills = bar.querySelectorAll("[data-filter]");
      pills.forEach((pill) => {
        pill.addEventListener("click", () => {
          const cat = pill.getAttribute("data-filter");
          pills.forEach((p) => p.classList.toggle("on", p === pill));
          grid.querySelectorAll("[data-cat]").forEach((card) => {
            const match = cat === "all" || card.getAttribute("data-cat") === cat;
            card.style.display = match ? "" : "none";
          });
        });
      });
    });

    /* ----------------------------------------------------------------------
       11. Interactive SDR Cost & ROI Calculator (/why-suprgtm)
       ---------------------------------------------------------------------- */
    const roiM = document.getElementById("roi-m");
    const roiA = document.getElementById("roi-a");
    const roiC = document.getElementById("roi-c");
    if (roiM && roiA && roiC) {
      const usd = (v) => "$" + Math.round(v).toLocaleString("en-US");
      const updateRoi = () => {
        const m = Number(roiM.value);
        const a = Number(roiA.value);
        const c = Number(roiC.value);

        document.getElementById("roi-m-val").textContent = m + " / mo";
        document.getElementById("roi-a-val").textContent = usd(a);
        document.getElementById("roi-c-val").textContent = c + "%";

        const reps = Math.max(1, Math.ceil(m / 12));
        const inhouse = reps * 98000;
        const agency = reps * 72000;
        const pipeline = m * 12 * 0.5 * a;
        const won = pipeline * (c / 100);

        document.getElementById("roi-inhouse").textContent = usd(inhouse);
        document.getElementById("roi-agency").textContent = usd(agency);
        document.getElementById("roi-pipeline").textContent = usd(pipeline);
        document.getElementById("roi-won").textContent =
          "Est. " + usd(won) + " closed-won ARR · Live in 5–7 days (vs. 60–90 day SDR ramp)";
      };
      [roiM, roiA, roiC].forEach((el) => el.addEventListener("input", updateRoi));
      updateRoi();
    }

    /* ----------------------------------------------------------------------
       12. Free 1-Account Sample Brief Form (/book-a-call)
       ---------------------------------------------------------------------- */
    const auditForm = document.getElementById("audit-form");
    const auditMsg = document.getElementById("audit-msg");
    if (auditForm && auditMsg) {
      auditForm.addEventListener("submit", (e) => {
        e.preventDefault();
        auditMsg.textContent =
          "✓ Request received! Our GTM operators will send your 1-account decision-maker & signal brief within 24 hours.";
        auditForm.reset();
      });
    }

    /* ----------------------------------------------------------------------
       13. Live Bengaluru IST Clock & Year in Footer
       ---------------------------------------------------------------------- */
    function updateClock() {
      const now = new Date();
      const ist = now.toLocaleTimeString("en-IN", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
        timeZone: "Asia/Kolkata"
      });
      document.querySelectorAll("[data-ist-clock]").forEach((el) => {
        el.textContent = ist + " IST";
      });
      document.querySelectorAll("[data-year]").forEach((el) => {
        el.textContent = String(now.getFullYear());
      });
    }
    updateClock();
    setInterval(updateClock, 30000);
  });
})();
