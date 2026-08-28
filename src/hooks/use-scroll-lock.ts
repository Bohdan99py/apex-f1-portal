"use client";

import { useEffect } from "react";

/**
 * Один лічильник на всю сторінку.
 *
 * Раніше кожне вікно саме запам'ятовувало попереднє значення overflow і
 * відновлювало його при закритті. Якщо вікна відкривались одне поверх одного
 * (команда -> пілот) і сторінка мінялась переходом із внутрішнього посилання,
 * обидва прибирались одночасно, і те, що знімалось останнім, повертало на
 * body значення "hidden" — сторінка назавжди лишалась без прокрутки.
 * Тепер overflow знімається лише коли закрилось останнє вікно.
 */
let locks = 0;

function apply(): void {
  document.body.style.overflow = locks > 0 ? "hidden" : "";
}

export function useScrollLock(active: boolean): void {
  useEffect(() => {
    if (!active) return;
    locks += 1;
    apply();
    return () => {
      locks = Math.max(locks - 1, 0);
      apply();
    };
  }, [active]);
}

/** Скільки зараз відкрито блокувань — для сторожа при зміні маршруту. */
export function scrollLockCount(): number {
  return locks;
}

export function releaseScrollLockIfIdle(): void {
  if (locks === 0) document.body.style.overflow = "";
}
