import { useState } from "react";
import { flushSync } from "react-dom";

import { LOCALE_INFO, LOCALES, type Locale } from "@/shared/i18n/locales";
import { useI18n } from "@/shared/i18n/useI18n";
import Flag from "@/shared/ui/Flag/Flag";
import Icon from "@/shared/ui/Icon/Icon";
import Popover from "@/shared/ui/Popover/Popover";
import { usePopover } from "@/shared/ui/Popover/usePopover";

import styles from "./LanguagePicker.module.scss";

interface LanguagePickerProps {
  value: Locale;
  onChange: (locale: Locale) => void;
}

// A button with the language's flag and name that opens the list of them all
const LanguagePicker = ({ value, onChange }: LanguagePickerProps) => {
  const { t } = useI18n();
  const popover = usePopover();
  const [open, setOpen] = useState(false);
  const current = LOCALE_INFO[value];

  // Renders the list before the popover shows
  const handleToggle = (next: boolean) => {
    if (next) flushSync(() => setOpen(true));
    else setOpen(false);
  };

  // Switches the language and closes the list
  const choose = (locale: Locale) => {
    popover.close();
    if (locale !== value) onChange(locale);
  };

  return (
    <>
      <button
        type="button"
        className={styles.trigger}
        aria-label={`${t("settings.language")} ${current.name}`}
        {...popover.triggerProps}
      >
        <Flag country={current.flag} />
        <span className={styles.name} lang={value}>
          {current.name}
        </span>
        <Icon name="chevronDown" className={styles.chevron} />
      </button>
      <Popover
        id={popover.id}
        popoverRef={popover.ref}
        anchorName={popover.anchorName}
        label={t("settings.language")}
        className={styles.panel}
        onToggle={handleToggle}
      >
        {open
          ? LOCALES.map((code) => (
              <button
                key={code}
                type="button"
                className={styles.option}
                aria-pressed={code === value}
                lang={code}
                onClick={() => choose(code)}
              >
                <Flag country={LOCALE_INFO[code].flag} />
                <span className={styles.name}>{LOCALE_INFO[code].name}</span>
                <Icon name="check" className={styles.check} />
              </button>
            ))
          : null}
      </Popover>
    </>
  );
};

export default LanguagePicker;
