/*
  Одноразовая миграция устаревшей темы по умолчанию.

  Раньше `colorMode.preference` по умолчанию было `'system'`, и модуль писал это
  значение в localStorage каждому, кто открывал сайт. После смены дефолта на
  `'light'` такие посетители всё равно получали системную тему: инлайновый
  скрипт `@nuxtjs/color-mode` читает сохранённое значение раньше, чем
  `preference` из `nuxt.config.ts`, и отдаёт его клиентскому плагину, который
  на `app:mounted` затирает им `preference`.

  Смотрим именно на то, что прочитал инлайновый скрипт
  (`window.__NUXT_COLOR_MODE__.preference`): к этому моменту localStorage может
  уже быть перезаписан жизненным циклом модуля, так что проверять его нельзя.
  Пустое хранилище и явный выбор (`light` / `dark` — только их пишет
  переключатель) не трогаем.
*/
export default defineNuxtPlugin(() => {
    // Только клиент: на сервере (prerender) нет ни window, ни localStorage,
    // а preference там и так берётся из nuxt.config.ts.
    if (!import.meta.client) {
        return
    }

    type ColorModeHelper = { preference?: string }
    const helper = (window as unknown as Record<string, ColorModeHelper | undefined>)
        .__NUXT_COLOR_MODE__

    if (helper?.preference !== 'system') {
        return
    }

    const colorMode = useColorMode()

    try {
        window.localStorage.removeItem('romkinblog-color-scheme')
    } catch {
        // приватный режим или заблокированное хранилище — тема всё равно выставится ниже
    }

    colorMode.preference = 'light'
    // Гасит хук `app:mounted`, который иначе вернул бы прочитанный из
    // хранилища `system` обратно в `preference`.
    colorMode.unknown = false
})
