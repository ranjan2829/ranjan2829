"use client";

import { useEffect, useRef } from "react";

/**
 * Writes a word using the characters of a program. The page passes in this very
 * file, so the picture is made of the code that draws it.
 */
export function CodePortrait({ word, source }: { word: string; source: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const pen = canvas?.getContext("2d");
    if (!canvas || !pen) return;

    const css = getComputedStyle(document.documentElement);
    const color = (name: string) => css.getPropertyValue(name).trim();
    const mono = color("--face-code");
    const sans = color("--face-text");
    const ink = color("--ink");
    const faint = color("--faint");
    const pencil = color("--pencil");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const program = source.replace(/\s+/g, " ");
    const page = document.createElement("canvas");
    let cell = { w: 0, h: 0, size: 0 };
    let grid = { cols: 0, rows: 0 };
    let shape = new Uint8Array();
    let frame = 0;
    let gone = false;

    const glyph = (col: number, row: number) => program[(row * grid.cols + col) % program.length];

    /** Set the word in heavy type, then note which cells its strokes cover. */
    const measure = (width: number) => {
      const size = Math.max(5, Math.min(11, width / 118));
      cell = { size, w: size * 0.6, h: size * 1.12 };

      const stencil = document.createElement("canvas").getContext("2d", { willReadFrequently: true })!;
      stencil.font = `800 100px ${sans}`;
      const box = stencil.measureText(word);
      const span = box.actualBoundingBoxLeft + box.actualBoundingBoxRight;
      const scale = (width * 0.985) / span;
      const rise = box.actualBoundingBoxAscent * scale;
      const drop = box.actualBoundingBoxDescent * scale;
      const margin = cell.h * 2;

      grid = { cols: Math.floor(width / cell.w), rows: Math.ceil((rise + drop + margin * 2) / cell.h) };
      stencil.canvas.width = grid.cols * 3;
      stencil.canvas.height = grid.rows * 3;
      stencil.scale(3 / cell.w, 3 / cell.h);
      stencil.font = `800 ${100 * scale}px ${sans}`;
      stencil.fillText(word, box.actualBoundingBoxLeft * scale + width * 0.0075, margin + rise);

      const { data } = stencil.getImageData(0, 0, grid.cols * 3, grid.rows * 3);
      shape = new Uint8Array(grid.cols * grid.rows);
      for (let row = 0; row < grid.rows; row++) {
        for (let col = 0; col < grid.cols; col++) {
          let cover = 0;
          for (let y = 0; y < 3; y++) {
            for (let x = 0; x < 3; x++) cover += data[((row * 3 + y) * grid.cols * 3 + col * 3 + x) * 4 + 3];
          }
          shape[row * grid.cols + col] = cover / 9;
        }
      }
    };

    /** Print the program once: heavy where the word is, a whisper elsewhere. */
    const print = (width: number) => {
      const height = grid.rows * cell.h;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.style.height = `${height}px`;
      for (const sheet of [canvas, page]) {
        sheet.width = Math.round(width * ratio);
        sheet.height = Math.round(height * ratio);
      }
      const press = page.getContext("2d")!;
      press.scale(ratio, ratio);
      press.textBaseline = "top";
      for (const heavy of [false, true]) {
        press.font = `${heavy ? 800 : 400} ${cell.size}px ${mono}`;
        press.fillStyle = heavy ? ink : faint;
        for (let row = 0; row < grid.rows; row++) {
          for (let col = 0; col < grid.cols; col++) {
            if (shape[row * grid.cols + col] > 110 === heavy) press.fillText(glyph(col, row), col * cell.w, row * cell.h);
          }
        }
      }
      pen.setTransform(ratio, 0, 0, ratio, 0, 0);
      pen.textBaseline = "top";
    };

    const show = () => {
      pen.clearRect(0, 0, canvas.width, canvas.height);
      pen.drawImage(page, 0, 0, canvas.clientWidth, canvas.clientHeight);
    };

    /** Type the lines out, each starting a beat after the one above. */
    const type = (start: number) => (now: number) => {
      const ratio = page.width / canvas.clientWidth;
      let busy = false;
      pen.clearRect(0, 0, canvas.width, canvas.height);
      for (let row = 0; row < grid.rows; row++) {
        const t = Math.min(1, Math.max(0, (now - start - row * 14) / 700));
        const width = Math.ceil(grid.cols * (1 - (1 - t) ** 3)) * cell.w;
        if (t < 1) busy = true;
        if (width > 0) {
          const y = row * cell.h;
          pen.drawImage(page, 0, y * ratio, width * ratio, cell.h * ratio, 0, y, width, cell.h);
        }
      }
      if (busy) frame = requestAnimationFrame(type(start));
    };

    /** Under the pointer, the texture becomes a program you can read. */
    const read = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      const at = Math.floor((event.clientY - box.top) / cell.h);
      const x = event.clientX - box.left;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        show();
        const reach = cell.size * 24;
        for (let row = at - 3; row <= at + 3; row++) {
          if (row < 0 || row >= grid.rows) continue;
          const half = reach * Math.sqrt(1 - ((row - at) / 4) ** 2);
          const from = Math.max(0, Math.floor((x - half) / cell.w));
          const to = Math.min(grid.cols, Math.ceil((x + half) / cell.w));
          pen.clearRect(from * cell.w, row * cell.h, (to - from) * cell.w, cell.h);
          pen.fillStyle = pencil;
          pen.font = `500 ${cell.size}px ${mono}`;
          for (let col = from; col < to; col++) pen.fillText(glyph(col, row), col * cell.w, row * cell.h);
        }
      });
    };

    const leave = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(show);
    };

    let width = 0;
    const layout = (animate: boolean) => {
      width = canvas.clientWidth;
      measure(width);
      print(width);
      cancelAnimationFrame(frame);
      if (animate && !still) frame = requestAnimationFrame(type(performance.now()));
      else show();
    };
    const resize = new ResizeObserver(() => {
      if (canvas.clientWidth !== width) layout(false);
    });

    const faces = [`400 10px ${mono}`, `500 10px ${mono}`, `800 10px ${mono}`, `800 10px ${sans}`];
    Promise.allSettled(faces.map((face) => document.fonts.load(face))).then(() => {
      if (gone) return;
      layout(true);
      resize.observe(canvas);
      canvas.addEventListener("pointermove", read);
      canvas.addEventListener("pointerleave", leave);
    });

    return () => {
      gone = true;
      cancelAnimationFrame(frame);
      resize.disconnect();
      canvas.removeEventListener("pointermove", read);
      canvas.removeEventListener("pointerleave", leave);
    };
  }, [word, source]);

  return <canvas ref={canvasRef} aria-hidden className="block aspect-[10/3.6] w-full" />;
}
