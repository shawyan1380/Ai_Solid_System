"use client";

import React, { useState, useEffect, useId } from "react";
import { useTranslation } from "react-i18next";
import ReactSelect, {
  Props as ReactSelectProps,
  StylesConfig,
  GroupBase,
} from "react-select";

export interface SelectOption<T = string | number> {
  value: T;
  label: string;
  badge?: string;
  sublabel?: string;
  icon?: React.ReactNode;
}

export interface CustomSelectProps<
  Option = SelectOption,
  IsMulti extends boolean = false,
  Group extends GroupBase<Option> = GroupBase<Option>
> extends Omit<ReactSelectProps<Option, IsMulti, Group>, "styles"> {
  label?: string;
  className?: string;
  fullWidth?: boolean;
}

export function AppSelect<
  Option extends SelectOption = SelectOption,
  IsMulti extends boolean = false
>({
  options,
  value,
  onChange,
  placeholder,
  isRtl,
  isClearable = false,
  isSearchable = true,
  isDisabled = false,
  className = "",
  instanceId,
  ...rest
}: CustomSelectProps<Option, IsMulti>) {
  const { i18n } = useTranslation();
  const isFa = (i18n?.language || "fa").startsWith("fa");
  const effectiveRtl = isRtl !== undefined ? isRtl : isFa;
  const effectivePlaceholder = placeholder !== undefined ? placeholder : (isFa ? "انتخاب کنید..." : "Select...");

  const [mounted, setMounted] = useState(false);
  const defaultId = useId();

  useEffect(() => {
    setMounted(true);
  }, []);

  const customStyles: StylesConfig<Option, IsMulti> = {
    control: (base, state) => ({
      ...base,
      backgroundColor: "var(--bg-input, #121216)",
      borderColor: state.isFocused
        ? "var(--border-focus, rgba(255, 255, 255, 0.28))"
        : "var(--border-subtle, rgba(255, 255, 255, 0.08))",
      borderRadius: "var(--radius-md, 10px)",
      minHeight: "38px",
      boxShadow: state.isFocused
        ? "0 0 0 2px var(--accent-glow, rgba(255, 255, 255, 0.06))"
        : "none",
      transition: "all 0.18s ease",
      cursor: "pointer",
      direction: effectiveRtl ? "rtl" : "ltr",
      "&:hover": {
        borderColor: state.isFocused
          ? "var(--border-focus, rgba(255, 255, 255, 0.35))"
          : "var(--border-medium, rgba(255, 255, 255, 0.14))",
      },
    }),
    menu: (base) => ({
      ...base,
      backgroundColor: "var(--bg-surface-elevated, #16161b)",
      border: "1px solid var(--border-medium, rgba(255, 255, 255, 0.10))",
      borderRadius: "var(--radius-md, 12px)",
      boxShadow: "0 14px 34px rgba(0, 0, 0, 0.3)",
      backdropFilter: "blur(20px)",
      WebkitBackdropFilter: "blur(20px)",
      zIndex: 99999,
      overflow: "hidden",
      marginTop: "5px",
      direction: effectiveRtl ? "rtl" : "ltr",
    }),
    menuList: (base) => ({
      ...base,
      padding: "5px",
      maxHeight: "260px",
    }),
    option: (base, state) => ({
      ...base,
      backgroundColor: state.isSelected
        ? "var(--bg-sidebar-hover, rgba(255, 255, 255, 0.12))"
        : state.isFocused
        ? "var(--border-subtle, rgba(255, 255, 255, 0.06))"
        : "transparent",
      color: state.isSelected ? "var(--text-primary, #ffffff)" : "var(--text-secondary, #f8fafc)",
      border: state.isSelected ? "1px solid var(--border-medium, rgba(255, 255, 255, 0.15))" : "1px solid transparent",
      borderRadius: "var(--radius-sm, 7px)",
      padding: "8px 11px",
      fontSize: "0.85rem",
      fontWeight: state.isSelected ? 600 : 400,
      cursor: "pointer",
      transition: "all 0.12s ease",
      marginBottom: "2px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      "&:active": {
        backgroundColor: "var(--bg-sidebar-hover, rgba(255, 255, 255, 0.16))",
      },
    }),
    singleValue: (base) => ({
      ...base,
      color: "var(--text-primary, #f8fafc)",
      fontSize: "0.88rem",
      fontWeight: 500,
    }),
    placeholder: (base) => ({
      ...base,
      color: "var(--text-muted, #71717a)",
      fontSize: "0.84rem",
    }),
    input: (base) => ({
      ...base,
      color: "var(--text-primary, #f8fafc)",
      fontFamily: "inherit",
    }),
    dropdownIndicator: (base, state) => ({
      ...base,
      color: state.isFocused
        ? "var(--text-primary, #ffffff)"
        : "var(--text-muted, #71717a)",
      padding: "5px 7px",
      transition: "transform 0.18s ease, color 0.18s ease",
      transform: state.selectProps.menuIsOpen ? "rotate(180deg)" : "rotate(0deg)",
      "&:hover": {
        color: "var(--text-primary, #ffffff)",
      },
    }),
    clearIndicator: (base) => ({
      ...base,
      color: "var(--text-muted, #64748b)",
      padding: "5px 7px",
      "&:hover": {
        color: "#ef4444",
      },
    }),
    indicatorSeparator: (base) => ({
      ...base,
      backgroundColor: "var(--border-subtle, rgba(255, 255, 255, 0.07))",
      margin: "7px 0",
    }),
  };

  // Custom Option rendering with subtle minimal badge
  const formatOptionLabel = (option: any) => {
    return (
      <div className="react-select-option-content" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          {option.icon && <span>{option.icon}</span>}
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span>{option.label}</span>
            {option.sublabel && (
              <span style={{ fontSize: "0.70rem", color: "var(--text-muted, #64748b)", marginTop: "1px" }}>
                {option.sublabel}
              </span>
            )}
          </div>
        </div>
        {option.badge && (
          <span
            style={{
              fontSize: "0.66rem",
              fontWeight: 500,
              padding: "1px 7px",
              borderRadius: "10px",
              background: "rgba(255, 255, 255, 0.06)",
              color: "var(--text-secondary, #94a3b8)",
              border: "1px solid var(--border-subtle, rgba(255, 255, 255, 0.08))",
            }}
          >
            {option.badge}
          </span>
        )}
      </div>
    );
  };

  if (!mounted) {
    // Render placeholder while mounting on client to prevent hydration mismatch
    return (
      <div
        className={`app-select-skeleton ${className}`}
        style={{
          minHeight: "42px",
          borderRadius: "10px",
          background: "var(--bg-input, #0f172a)",
          border: "1px solid var(--border-medium, rgba(255, 255, 255, 0.12))",
        }}
      />
    );
  }

  return (
    <ReactSelect
      instanceId={instanceId || defaultId}
      options={options}
      value={value}
      onChange={onChange}
      styles={customStyles}
      placeholder={effectivePlaceholder}
      isRtl={effectiveRtl}
      isClearable={isClearable}
      isSearchable={isSearchable}
      isDisabled={isDisabled}
      formatOptionLabel={formatOptionLabel}
      className={`app-custom-react-select ${className}`}
      classNamePrefix="app-select"
      {...rest}
    />
  );
}

export default AppSelect;
