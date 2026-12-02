import { useEffect, useRef } from "react";
import { type Slide } from "@/data/decks";
import { type SlideTheme, themeVars } from "@/data/themes";
import { cn } from "@/lib/utils";

const u = (value: number) => `calc(var(--u) * ${value})`;

type EditableProps = {
  value: string;
  onChange?: (value: string) => void;
  style?: React.CSSProperties;
  className?: string;
  as?: "div" | "span";
  multiline?: boolean;
};

function Ed({
  value,
  onChange,
  style,
  className,
  as = "div",
  multiline = false,
}: EditableProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (document.activeElement === node) return;
    if (node.innerText !== value) node.innerText = value;
  }, [value]);

  const Tag = as;

  if (!onChange) {
    return (
      <Tag className={className} style={style}>
        {value}
      </Tag>
    );
  }

  return (
    <Tag
      ref={ref as React.RefObject<HTMLDivElement>}
      role="textbox"
      tabIndex={0}
      contentEditable
      suppressContentEditableWarning
      spellCheck={false}
      className={cn("editable", className)}
      style={style}
      onBlur={event => {
        const next = event.currentTarget.innerText.replace(/\s+/g, " ").trim();
        if (next !== value) onChange(next);
      }}
      onKeyDown={event => {
        if (event.key === "Escape") event.currentTarget.blur();
        if (event.key === "Enter" && !multiline) {
          event.preventDefault();
          event.currentTarget.blur();
        }
      }}
    />
  );
}

function Motif({ theme }: { theme: SlideTheme }) {
  const { accent, ink, motif } = theme;

  if (motif === "rule") {
    return (
      <div
        style={{
          position: "absolute",
          inset: u(34),
          border: `${u(1)} solid ${ink}22`,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: u(-4),
            left: u(-4),
            width: u(34),
            height: u(34),
            borderTop: `${u(2)} solid ${accent}`,
            borderLeft: `${u(2)} solid ${accent}`,
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: u(-4),
            right: u(-4),
            width: u(34),
            height: u(34),
            borderBottom: `${u(2)} solid ${accent}`,
            borderRight: `${u(2)} solid ${accent}`,
          }}
        />
      </div>
    );
  }

  if (motif === "grid") {
    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `linear-gradient(to right, ${ink}0d 1px, transparent 1px), linear-gradient(to bottom, ${ink}0d 1px, transparent 1px)`,
          backgroundSize: `${u(80)} ${u(80)}`,
          maskImage:
            "radial-gradient(ellipse at 70% 30%, black 10%, transparent 72%)",
        }}
      />
    );
  }

  if (motif === "orb") {
    return (
      <>
        <div
          style={{
            position: "absolute",
            width: u(620),
            height: u(620),
            right: u(-190),
            bottom: u(-250),
            borderRadius: "50%",
            background: `radial-gradient(circle at 35% 35%, ${accent}33, ${accent}0a 55%, transparent 72%)`,
          }}
        />
        <div
          style={{
            position: "absolute",
            width: u(220),
            height: u(220),
            right: u(80),
            top: u(-90),
            borderRadius: "50%",
            border: `${u(1)} solid ${ink}14`,
          }}
        />
      </>
    );
  }

  if (motif === "blocks") {
    return (
      <>
        <div
          style={{
            position: "absolute",
            right: 0,
            top: 0,
            width: u(150),
            height: u(24),
            background: accent,
          }}
        />
        <div
          style={{
            position: "absolute",
            right: u(90),
            bottom: u(-70),
            width: u(230),
            height: u(230),
            borderRadius: "50%",
            background: accent,
            opacity: 0.12,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 0,
            bottom: 0,
            width: u(26),
            height: u(26),
            background: "#e8482c",
            opacity: 0.85,
          }}
        />
      </>
    );
  }

  if (motif === "dots") {
    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `radial-gradient(${ink}22 1.2px, transparent 1.2px)`,
          backgroundSize: `${u(26)} ${u(26)}`,
          maskImage:
            "radial-gradient(ellipse at 80% 20%, black 5%, transparent 60%)",
        }}
      />
    );
  }

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {[0.333, 0.666].map(x => (
        <div
          key={x}
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: `${x * 100}%`,
            width: u(1),
            background: `${ink}12`,
          }}
        />
      ))}
    </div>
  );
}

function Footer({
  theme,
  page,
}: {
  theme: SlideTheme;
  page?: { index: number; total: number };
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: u(11),
        letterSpacing: "0.18em",
        textTransform: "uppercase",
        color: theme.muted,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: u(10) }}>
        <span
          style={{
            width: u(7),
            height: u(7),
            background: theme.accent,
            display: "inline-block",
          }}
        />
        Decksy
      </div>
      {page ? (
        <div style={{ display: "flex", alignItems: "center", gap: u(8) }}>
          <span style={{ color: theme.ink }}>
            {String(page.index + 1).padStart(2, "0")}
          </span>
          <span style={{ opacity: 0.5 }}>/</span>
          <span>{String(page.total).padStart(2, "0")}</span>
        </div>
      ) : null}
    </div>
  );
}

function Kicker({
  theme,
  text,
  style,
}: {
  theme: SlideTheme;
  text: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      style={{
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: u(13),
        letterSpacing: "0.2em",
        textTransform: "uppercase",
        color: theme.accent,
        ...style,
      }}
    >
      {text}
    </div>
  );
}

type SlideCanvasProps = {
  slide: Slide;
  theme: SlideTheme;
  className?: string;
  page?: { index: number; total: number };
  onPatch?: (patch: Partial<Slide>) => void;
};

export function SlideCanvas({
  slide,
  theme,
  className,
  page,
  onPatch,
}: SlideCanvasProps) {
  const editable = Boolean(onPatch);
  const titleSize = (base: number) => {
    const length = (slide.title ?? "").length;
    const shrink =
      length > 72 ? 0.72 : length > 52 ? 0.84 : length > 36 ? 0.93 : 1;
    const monoAdjust = theme.id === "mono" ? 0.82 : 1;
    return u(base * shrink * monoAdjust);
  };

  const display: React.CSSProperties = {
    fontFamily: "var(--s-display)",
    fontWeight: theme.id === "editorial" || theme.id === "sage" ? 400 : 500,
    letterSpacing: theme.id === "mono" ? "-0.04em" : "-0.03em",
    lineHeight: 1,
    color: "var(--s-ink)",
  };

  const padding = `${u(74)} ${u(86)}`;

  return (
    <div className={cn("slide-frame", className)}>
      <div className="slide-root" style={themeVars(theme)}>
        <Motif theme={theme} />

        <div style={{ position: "absolute", inset: 0, zIndex: 1 }}>
          {slide.layout === "title" && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                padding,
                display: "flex",
                flexDirection: "column",
              }}
            >
              <Kicker theme={theme} text={slide.kicker ?? "Decksy"} />
              <div style={{ flex: 1 }} />
              <Ed
                value={slide.title ?? ""}
                onChange={editable ? title => onPatch?.({ title }) : undefined}
                style={{
                  ...display,
                  fontSize: titleSize(78),
                  maxWidth: u(1000),
                }}
              />
              {slide.subtitle !== undefined && (
                <Ed
                  value={slide.subtitle}
                  onChange={
                    editable ? subtitle => onPatch?.({ subtitle }) : undefined
                  }
                  style={{
                    marginTop: u(28),
                    fontSize: u(24),
                    lineHeight: 1.45,
                    color: "var(--s-muted)",
                    maxWidth: u(700),
                  }}
                />
              )}
              <div style={{ height: u(46) }} />
              <Footer theme={theme} page={page} />
            </div>
          )}

          {slide.layout === "section" && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                padding,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  justifyContent: "space-between",
                }}
              >
                <div
                  style={{
                    width: u(90),
                    height: u(5),
                    background: theme.accent,
                    marginTop: u(8),
                  }}
                />
                <div
                  style={{
                    ...display,
                    fontSize: u(230),
                    lineHeight: 0.75,
                    color: theme.accent,
                    opacity: 0.14,
                    letterSpacing: "-0.06em",
                  }}
                >
                  {(slide.kicker ?? "").slice(0, 2).trim() || "01"}
                </div>
              </div>
              <div>
                <Kicker
                  theme={theme}
                  text={slide.kicker ?? "Rozdział"}
                  style={{ marginBottom: u(22) }}
                />
                <Ed
                  value={slide.title ?? ""}
                  onChange={
                    editable ? title => onPatch?.({ title }) : undefined
                  }
                  style={{
                    ...display,
                    fontSize: titleSize(92),
                    maxWidth: u(900),
                  }}
                />
                {slide.subtitle !== undefined && (
                  <Ed
                    value={slide.subtitle}
                    onChange={
                      editable ? subtitle => onPatch?.({ subtitle }) : undefined
                    }
                    style={{
                      marginTop: u(24),
                      fontSize: u(23),
                      color: "var(--s-muted)",
                      maxWidth: u(640),
                      lineHeight: 1.4,
                    }}
                  />
                )}
              </div>
              <Footer theme={theme} page={page} />
            </div>
          )}

          {slide.layout === "bullets" && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                padding,
                display: "flex",
                flexDirection: "column",
              }}
            >
              <Kicker theme={theme} text={slide.kicker ?? "Punkty"} />
              <div
                style={{
                  flex: 1,
                  display: "grid",
                  gridTemplateColumns: "0.9fr 1.1fr",
                  gap: u(60),
                  alignItems: "center",
                }}
              >
                <Ed
                  value={slide.title ?? ""}
                  onChange={
                    editable ? title => onPatch?.({ title }) : undefined
                  }
                  style={{
                    ...display,
                    fontSize: titleSize(54),
                    maxWidth: u(460),
                  }}
                />
                <div>
                  {(slide.bullets ?? []).map((bullet, index) => (
                    <div
                      key={index}
                      style={{
                        display: "flex",
                        gap: u(20),
                        padding: `${u(18)} 0`,
                        borderTop: `${u(1)} solid ${theme.ink}1f`,
                        alignItems: "baseline",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: '"JetBrains Mono", monospace',
                          fontSize: u(12),
                          color: theme.accent,
                          letterSpacing: "0.1em",
                        }}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <Ed
                        value={bullet}
                        onChange={
                          editable
                            ? value => {
                                const next = [...(slide.bullets ?? [])];
                                next[index] = value;
                                onPatch?.({ bullets: next });
                              }
                            : undefined
                        }
                        style={{
                          fontSize: u(22),
                          lineHeight: 1.4,
                          color: "var(--s-ink)",
                          flex: 1,
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>
              <Footer theme={theme} page={page} />
            </div>
          )}

          {slide.layout === "quote" && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                padding,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <Kicker theme={theme} text={slide.kicker ?? "Cytat"} />
              <div style={{ position: "relative", maxWidth: u(1010) }}>
                <div
                  style={{
                    position: "absolute",
                    left: u(-10),
                    top: u(-120),
                    fontFamily: '"Instrument Serif", Georgia, serif',
                    fontSize: u(260),
                    lineHeight: 1,
                    color: theme.accent,
                    opacity: 0.22,
                    pointerEvents: "none",
                  }}
                >
                  “
                </div>
                <Ed
                  value={slide.quote ?? ""}
                  onChange={
                    editable ? quote => onPatch?.({ quote }) : undefined
                  }
                  style={{
                    ...display,
                    fontSize: u(52),
                    lineHeight: 1.16,
                    letterSpacing: "-0.02em",
                    position: "relative",
                  }}
                />
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: u(16),
                    marginTop: u(40),
                  }}
                >
                  <div
                    style={{
                      width: u(40),
                      height: u(2),
                      background: theme.accent,
                    }}
                  />
                  <Ed
                    value={slide.author ?? ""}
                    onChange={
                      editable ? author => onPatch?.({ author }) : undefined
                    }
                    style={{
                      fontFamily: '"JetBrains Mono", monospace',
                      fontSize: u(14),
                      letterSpacing: "0.16em",
                      textTransform: "uppercase",
                      color: "var(--s-muted)",
                    }}
                  />
                </div>
              </div>
              <Footer theme={theme} page={page} />
            </div>
          )}

          {slide.layout === "stats" && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                padding,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <Kicker theme={theme} text={slide.kicker ?? "Liczby"} />
                <Ed
                  value={slide.title ?? ""}
                  onChange={
                    editable ? title => onPatch?.({ title }) : undefined
                  }
                  style={{
                    ...display,
                    fontSize: titleSize(46),
                    marginTop: u(18),
                    maxWidth: u(760),
                  }}
                />
              </div>
              <div
                style={{ display: "flex", gap: u(44), alignItems: "flex-end" }}
              >
                {(slide.stats ?? []).map((stat, index) => (
                  <div
                    key={index}
                    style={{
                      flex: 1,
                      borderTop: `${u(2)} solid ${theme.accent}`,
                      paddingTop: u(24),
                    }}
                  >
                    <Ed
                      value={stat.value}
                      onChange={
                        editable
                          ? value => {
                              const next = [...(slide.stats ?? [])];
                              next[index] = { ...next[index], value };
                              onPatch?.({ stats: next });
                            }
                          : undefined
                      }
                      style={{
                        ...display,
                        fontSize: u(86),
                        color: theme.accent,
                        lineHeight: 0.95,
                      }}
                    />
                    <Ed
                      value={stat.label}
                      onChange={
                        editable
                          ? value => {
                              const next = [...(slide.stats ?? [])];
                              next[index] = { ...next[index], label: value };
                              onPatch?.({ stats: next });
                            }
                          : undefined
                      }
                      style={{
                        marginTop: u(16),
                        fontSize: u(17),
                        lineHeight: 1.4,
                        color: "var(--s-muted)",
                        maxWidth: u(260),
                      }}
                    />
                  </div>
                ))}
              </div>
              <Footer theme={theme} page={page} />
            </div>
          )}

          {slide.layout === "comparison" && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                padding,
                display: "flex",
                flexDirection: "column",
              }}
            >
              <Kicker theme={theme} text={slide.kicker ?? "Porównanie"} />
              <Ed
                value={slide.title ?? ""}
                onChange={editable ? title => onPatch?.({ title }) : undefined}
                style={{
                  ...display,
                  fontSize: titleSize(46),
                  marginTop: u(16),
                  maxWidth: u(820),
                }}
              />
              <div
                style={{
                  flex: 1,
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: u(36),
                  marginTop: u(38),
                  alignItems: "stretch",
                }}
              >
                {(slide.columns ?? []).map((column, columnIndex) => (
                  <div
                    key={columnIndex}
                    style={{
                      padding: u(28),
                      borderRadius: "var(--s-radius)",
                      background:
                        columnIndex === 1 ? theme.surface : "transparent",
                      border: `${u(1)} solid ${columnIndex === 1 ? theme.accent + "55" : theme.ink + "1a"}`,
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <Ed
                      value={column.title}
                      onChange={
                        editable
                          ? value => {
                              const next = [...(slide.columns ?? [])];
                              next[columnIndex] = {
                                ...next[columnIndex],
                                title: value,
                              };
                              onPatch?.({ columns: next });
                            }
                          : undefined
                      }
                      style={{
                        fontFamily: '"JetBrains Mono", monospace',
                        fontSize: u(12),
                        letterSpacing: "0.18em",
                        textTransform: "uppercase",
                        color: columnIndex === 1 ? theme.accent : theme.muted,
                        marginBottom: u(20),
                      }}
                    />
                    {(column.items ?? []).map((item, itemIndex) => (
                      <div
                        key={itemIndex}
                        style={{
                          display: "flex",
                          gap: u(14),
                          alignItems: "baseline",
                          padding: `${u(12)} 0`,
                          borderTop: `${u(1)} solid ${theme.ink}14`,
                        }}
                      >
                        <span
                          style={{
                            width: u(6),
                            height: u(6),
                            borderRadius: u(3),
                            background:
                              columnIndex === 1 ? theme.accent : theme.muted,
                            flexShrink: 0,
                            transform: `translateY(${u(-2)})`,
                          }}
                        />
                        <Ed
                          value={item}
                          onChange={
                            editable
                              ? value => {
                                  const next = [...(slide.columns ?? [])];
                                  const items = [...next[columnIndex].items];
                                  items[itemIndex] = value;
                                  next[columnIndex] = {
                                    ...next[columnIndex],
                                    items,
                                  };
                                  onPatch?.({ columns: next });
                                }
                              : undefined
                          }
                          style={{ fontSize: u(20), lineHeight: 1.35 }}
                        />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
              <div style={{ height: u(30) }} />
              <Footer theme={theme} page={page} />
            </div>
          )}

          {slide.layout === "timeline" && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                padding,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <Kicker theme={theme} text={slide.kicker ?? "Oś czasu"} />
                <Ed
                  value={slide.title ?? ""}
                  onChange={
                    editable ? title => onPatch?.({ title }) : undefined
                  }
                  style={{
                    ...display,
                    fontSize: titleSize(46),
                    marginTop: u(16),
                    maxWidth: u(800),
                  }}
                />
              </div>
              <div
                style={{ position: "relative", display: "flex", gap: u(30) }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: u(7),
                    left: 0,
                    right: 0,
                    height: u(1),
                    background: `${theme.ink}26`,
                  }}
                />
                {(slide.steps ?? []).map((step, index) => (
                  <div
                    key={index}
                    style={{ flex: 1, position: "relative", paddingTop: u(34) }}
                  >
                    <div
                      style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: u(14),
                        height: u(14),
                        borderRadius: "50%",
                        background: index === 0 ? theme.accent : theme.bg,
                        border: `${u(1.5)} solid ${theme.accent}`,
                      }}
                    />
                    <Ed
                      value={step.title}
                      onChange={
                        editable
                          ? value => {
                              const next = [...(slide.steps ?? [])];
                              next[index] = { ...next[index], title: value };
                              onPatch?.({ steps: next });
                            }
                          : undefined
                      }
                      style={{
                        fontFamily: '"JetBrains Mono", monospace',
                        fontSize: u(12),
                        letterSpacing: "0.16em",
                        textTransform: "uppercase",
                        color: theme.accent,
                        marginBottom: u(10),
                      }}
                    />
                    <Ed
                      value={step.text}
                      onChange={
                        editable
                          ? value => {
                              const next = [...(slide.steps ?? [])];
                              next[index] = { ...next[index], text: value };
                              onPatch?.({ steps: next });
                            }
                          : undefined
                      }
                      style={{
                        fontSize: u(21),
                        lineHeight: 1.35,
                        maxWidth: u(250),
                      }}
                    />
                  </div>
                ))}
              </div>
              <Footer theme={theme} page={page} />
            </div>
          )}

          {slide.layout === "image" && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "grid",
                gridTemplateColumns: "1.02fr 0.98fr",
              }}
            >
              <div
                style={{
                  padding,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <Kicker theme={theme} text={slide.kicker ?? "Obraz"} />
                <div>
                  <Ed
                    value={slide.title ?? ""}
                    onChange={
                      editable ? title => onPatch?.({ title }) : undefined
                    }
                    style={{
                      ...display,
                      fontSize: titleSize(52),
                      maxWidth: u(500),
                    }}
                  />
                  {slide.subtitle !== undefined && (
                    <Ed
                      value={slide.subtitle}
                      onChange={
                        editable
                          ? subtitle => onPatch?.({ subtitle })
                          : undefined
                      }
                      style={{
                        marginTop: u(20),
                        fontSize: u(19),
                        lineHeight: 1.45,
                        color: "var(--s-muted)",
                        maxWidth: u(440),
                      }}
                    />
                  )}
                </div>
                <Footer theme={theme} page={page} />
              </div>
              <div style={{ position: "relative", overflow: "hidden" }}>
                {slide.image && (
                  <img
                    src={slide.image}
                    alt={slide.imageAlt ?? "Fotografia do przykładowej prezentacji Decksy"}
                    style={{
                      position: "absolute",
                      inset: 0,
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                )}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: slide.image
                      ? "linear-gradient(180deg, rgba(10,11,13,0.04) 30%, rgba(10,11,13,0.3) 100%)"
                      : `linear-gradient(150deg, ${theme.accent} 0%, ${theme.surface} 55%, ${theme.bg} 100%)`,
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    width: u(520),
                    height: u(520),
                    borderRadius: "50%",
                    border: `${u(1)} solid ${theme.ink}33`,
                    left: u(40),
                    top: u(70),
                    display: slide.image ? "none" : undefined,
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    width: u(360),
                    height: u(360),
                    borderRadius: "50%",
                    border: `${u(1)} solid ${theme.ink}33`,
                    left: u(120),
                    top: u(150),
                    display: slide.image ? "none" : undefined,
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    width: u(180),
                    height: u(180),
                    borderRadius: "50%",
                    background: theme.ink,
                    opacity: 0.92,
                    left: u(210),
                    top: u(240),
                    display: slide.image ? "none" : undefined,
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    right: u(28),
                    bottom: u(28),
                    fontFamily: '"JetBrains Mono", monospace',
                    fontSize: u(10),
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: theme.ink,
                    opacity: 0.55,
                  }}
                >
                  {slide.image ? "Fotografia · 01" : "Ilustracja / 01"}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
