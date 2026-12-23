type CopyOptions = {
  value: string;
  openMailto?: boolean;
};

export function attachCopy(buttonId: string, { value, openMailto = false }: CopyOptions) {
  const button = document.getElementById(buttonId);
  if (!button || !value) return;

  const labels = Array.from(
    button.querySelectorAll<HTMLElement>('[data-copy-label], [data-copy-hint]')
  );
  const originals = labels.map((el) => el.textContent);

  button.addEventListener('click', () => {
    navigator.clipboard?.writeText(value);

    labels.forEach((el) => {
      el.textContent = 'Copied!';
    });

    if (openMailto) {
      window.setTimeout(() => {
        window.location.href = `mailto:${value}`;
      }, 100);
    }

    window.setTimeout(() => {
      labels.forEach((el, index) => {
        el.textContent = originals[index];
      });
    }, 2000);
  });
}
