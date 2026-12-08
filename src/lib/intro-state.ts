let introHandled = false;

export function isIntroHandled(): boolean {
  return introHandled;
}

export function markIntroHandled(): void {
  introHandled = true;
}
