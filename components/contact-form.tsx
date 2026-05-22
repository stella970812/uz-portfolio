"use client";

import type { FormEvent } from "react";
import { useState } from "react";

type SubmitStatus = "idle" | "success" | "error";

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<SubmitStatus>("idle");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus("idle");

    const form = event.currentTarget;
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

    if (!accessKey) {
      setStatus("error");
      setIsSubmitting(false);
      return;
    }

    const formData = new FormData(form);
    const payload = {
      access_key: accessKey,
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
      subject: "포트폴리오 사이트 문의",
      from_name: "정유지 포트폴리오",
    };

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { success?: boolean };

      if (!response.ok || !result.success) {
        throw new Error("Web3Forms submission failed");
      }

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
      <div className="flex flex-col gap-2">
        <label
          htmlFor="contact-name"
          className="text-xs font-semibold tracking-[0.15em] text-foreground/45 uppercase"
        >
          이름
        </label>
        <input
          id="contact-name"
          type="text"
          name="name"
          required
          placeholder="김삼성"
          className="rounded-xl border border-white/10 bg-neutral-800/60 px-4 py-3 text-sm text-foreground placeholder:text-foreground/25 outline-none transition-colors focus:border-white/25"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="contact-email"
          className="text-xs font-semibold tracking-[0.15em] text-foreground/45 uppercase"
        >
          이메일
        </label>
        <input
          id="contact-email"
          type="email"
          name="email"
          required
          placeholder="hello@example.com"
          className="rounded-xl border border-white/10 bg-neutral-800/60 px-4 py-3 text-sm text-foreground placeholder:text-foreground/25 outline-none transition-colors focus:border-white/25"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="contact-message"
          className="text-xs font-semibold tracking-[0.15em] text-foreground/45 uppercase"
        >
          메시지
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          required
          placeholder="작업 의뢰나 궁금한 점을 자유롭게 적어주세요."
          className="resize-none rounded-xl border border-white/10 bg-neutral-800/60 px-4 py-3 text-sm text-foreground placeholder:text-foreground/25 outline-none transition-colors focus:border-white/25"
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-2 inline-flex items-center justify-center gap-2 self-start rounded-xl border border-white/10 bg-neutral-950 px-8 py-3.5 text-sm font-semibold tracking-wide text-foreground transition-all duration-200 hover:border-white/25 hover:bg-white/5 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-55 disabled:hover:border-white/10 disabled:hover:bg-neutral-950"
      >
        {isSubmitting ? "보내는 중..." : "보내기"}
        {!isSubmitting && (
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M2 7h10M8 3l4 4-4 4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </button>

      {status !== "idle" && (
        <p
          className={`text-xs ${
            status === "success" ? "text-foreground/60" : "text-red-300/75"
          }`}
        >
          {status === "success"
            ? "메일이 전송됐어요. 곧 답장드릴게요"
            : "전송에 실패했어요. 잠시 후 다시 시도해주세요"}
        </p>
      )}
    </form>
  );
}
