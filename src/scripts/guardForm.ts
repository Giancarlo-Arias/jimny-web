import { fieldRules } from '@constants/form';

const MINIMUM_FILL_TIME = 1500;

export function guardForm(form: HTMLFormElement) {
  const events = new AbortController();
  const { signal } = events;
  const status = form.querySelector('[data-status]');
  let startedAt = performance.now();

  const say = (text: string) => {
    if (status) status.textContent = text;
  };

  const check = (name: keyof typeof fieldRules) => {
    const input = form.elements.namedItem(name);
    if (!(input instanceof HTMLInputElement)) return false;
    const rule = fieldRules[name];
    const value = input.value.trim();
    const valid = rule.pattern.test(value) && (name !== 'phone' || value.replace(/\D/g, '').length >= 8);
    input.setAttribute('aria-invalid', String(!valid));
    input.setCustomValidity(valid ? '' : rule.message);
    const error = form.querySelector(`[data-error="${name}"]`);
    if (error) error.textContent = valid ? '' : rule.message;
    return valid;
  };

  form.addEventListener('input', ({ target }) => {
    if (!(target instanceof HTMLInputElement) || target.getAttribute('aria-invalid') !== 'true') return;
    if (target.name === 'name' || target.name === 'phone') check(target.name);
  }, { signal });

  form.addEventListener('change', ({ target }) => {
    if (!(target instanceof HTMLInputElement)) return;
    if (target.name === 'version') {
      form.querySelectorAll<HTMLElement>('[data-colors]').forEach((group) => (group.hidden = group.dataset.colors !== target.value));
    }
    if (target.name.startsWith('color')) {
      const colorName = target.closest('fieldset')?.querySelector('[data-color-name]');
      if (colorName) colorName.textContent = target.value;
    }
  }, { signal });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const isBot = data.get('website') !== '' || performance.now() - startedAt < MINIMUM_FILL_TIME;
    if (isBot) return say('No se pudo procesar. Intente de nuevo.');

    const results = [check('name'), check('phone')];
    if (results.includes(false)) {
      form.querySelector<HTMLInputElement>('[aria-invalid="true"]')?.focus();
      return say('Revise los campos marcados.');
    }

    form.reset();
    startedAt = performance.now();
    form.querySelectorAll('input[type="radio"]:checked').forEach((radio) => radio.dispatchEvent(new Event('change', { bubbles: true })));
    say('Datos válidos. Es una muestra: no se envió ni se guardó nada.');
  }, { signal });

  return () => events.abort();
}
