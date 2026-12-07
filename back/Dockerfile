# ── Lamahat backend (Deno + Lesan) — production image ──────────────────
FROM denoland/deno:2

WORKDIR /app

# Cache dependencies first.
COPY deno.json deno.lock* ./
COPY deps.ts ./
RUN deno cache deps.ts

# Application source.
COPY mod.ts ./
COPY models/ ./models/
COPY src/ ./src/
COPY utils/ ./utils/
COPY scripts/ ./scripts/

ENV LESAN_PORT=1410
EXPOSE 1410

CMD ["deno", "run", "--allow-all", "--no-check", "mod.ts"]
