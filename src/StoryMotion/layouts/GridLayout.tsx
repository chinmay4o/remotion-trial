/**
 * GRID LAYOUT
 * ===========
 * CSS Grid-based positioning for complex multi-element compositions.
 * Allows for sophisticated element arrangement with staggered animations.
 */

import React from "react";
import { useCurrentFrame, useVideoConfig, spring } from "remotion";

// ============================================
// TYPES
// ============================================

export interface GridCellProps {
    children: React.ReactNode;
    column?: number | string;  // grid-column
    row?: number | string;     // grid-row
    colSpan?: number;
    rowSpan?: number;
    justify?: "start" | "center" | "end" | "stretch";
    align?: "start" | "center" | "end" | "stretch";

    // Animation
    animationDelay?: number;
    animateFrom?: "left" | "right" | "top" | "bottom" | "scale" | "fade";
}

export interface GridLayoutProps {
    children: React.ReactNode;
    columns?: number | string;  // number or template like "1fr 2fr 1fr"
    rows?: number | string;
    gap?: number;
    columnGap?: number;
    rowGap?: number;

    // Animation
    startFrame?: number;
    staggerDelay?: number;
    animateChildren?: boolean;

    // Styling
    padding?: number;
}

// ============================================
// GRID CELL COMPONENT
// ============================================

interface GridCellInternalProps extends GridCellProps {
    startFrame: number;
    cellIndex: number;
    staggerDelay: number;
    animate: boolean;
}

const GridCell: React.FC<GridCellInternalProps> = ({
    children,
    column,
    row,
    colSpan = 1,
    rowSpan = 1,
    justify = "center",
    align = "center",
    animationDelay = 0,
    animateFrom = "scale",
    startFrame,
    cellIndex,
    staggerDelay,
    animate,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const cellStartFrame = startFrame + cellIndex * staggerDelay + animationDelay;

    // Calculate animation progress
    const progress = animate
        ? spring({
            frame: Math.max(0, frame - cellStartFrame),
            fps,
            config: { damping: 15, stiffness: 80 },
        })
        : 1;

    // Calculate transform and opacity based on animation type
    let transform = "";
    let opacity = 1;

    if (animate && progress < 1) {
        switch (animateFrom) {
            case "left":
                transform = `translateX(${-50 * (1 - progress)}px)`;
                opacity = progress;
                break;
            case "right":
                transform = `translateX(${50 * (1 - progress)}px)`;
                opacity = progress;
                break;
            case "top":
                transform = `translateY(${-50 * (1 - progress)}px)`;
                opacity = progress;
                break;
            case "bottom":
                transform = `translateY(${50 * (1 - progress)}px)`;
                opacity = progress;
                break;
            case "scale":
                transform = `scale(${0.8 + 0.2 * progress})`;
                opacity = progress;
                break;
            case "fade":
            default:
                opacity = progress;
                break;
        }
    }

    const gridColumn = column || (colSpan > 1 ? `span ${colSpan}` : undefined);
    const gridRow = row || (rowSpan > 1 ? `span ${rowSpan}` : undefined);

    const cellStyle: React.CSSProperties = {
        gridColumn,
        gridRow,
        justifySelf: justify,
        alignSelf: align,
        transform,
        opacity,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
    };

    if (frame < cellStartFrame) return <div style={{ gridColumn, gridRow }} />;

    return <div style={cellStyle}>{children}</div>;
};

// ============================================
// MAIN COMPONENT
// ============================================

export const GridLayout: React.FC<GridLayoutProps> = ({
    children,
    columns = 3,
    rows = "auto",
    gap = 20,
    columnGap,
    rowGap,
    startFrame = 0,
    staggerDelay = 5,
    animateChildren = true,
    padding = 40,
}) => {
    const gridTemplateColumns = typeof columns === "number"
        ? `repeat(${columns}, 1fr)`
        : columns;

    const gridTemplateRows = typeof rows === "number"
        ? `repeat(${rows}, 1fr)`
        : rows;

    const containerStyle: React.CSSProperties = {
        position: "absolute",
        inset: 0,
        display: "grid",
        gridTemplateColumns,
        gridTemplateRows,
        gap: `${rowGap ?? gap}px ${columnGap ?? gap}px`,
        padding,
        alignContent: "center",
        justifyContent: "center",
    };

    // Wrap children with GridCell if they aren't already
    const wrappedChildren = React.Children.map(children, (child, index) => {
        if (!React.isValidElement(child)) return child;

        // If child is already a GridCell, enhance it
        if (child.type === GridCell) {
            return React.cloneElement(child, {
                startFrame,
                cellIndex: index,
                staggerDelay,
                animate: animateChildren,
            } as GridCellInternalProps);
        }

        // Wrap non-GridCell children
        return (
            <GridCell
                startFrame={startFrame}
                cellIndex={index}
                staggerDelay={staggerDelay}
                animate={animateChildren}
                animateFrom="scale"
            >
                {child}
            </GridCell>
        );
    });

    return <div style={containerStyle}>{wrappedChildren}</div>;
};

// ============================================
// PRESET GRID LAYOUTS
// ============================================

interface FeatureGridProps {
    features: Array<{
        icon?: React.ReactNode;
        title: React.ReactNode;
        description?: React.ReactNode;
    }>;
    startFrame?: number;
    columns?: number;
}

export const FeatureGrid: React.FC<FeatureGridProps> = ({
    features,
    startFrame = 0,
    columns = 3,
}) => {
    return (
        <GridLayout
            columns={columns}
            startFrame={startFrame}
            staggerDelay={8}
            gap={30}
        >
            {features.map((feature, index) => (
                <div
                    key={index}
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        textAlign: "center",
                        gap: 12,
                    }}
                >
                    {feature.icon}
                    {feature.title}
                    {feature.description}
                </div>
            ))}
        </GridLayout>
    );
};

interface BentoGridProps {
    items: React.ReactNode[];
    startFrame?: number;
}

export const BentoGrid: React.FC<BentoGridProps> = ({
    items,
    startFrame = 0,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    // Bento-style layout: mix of large and small cells
    const containerStyle: React.CSSProperties = {
        position: "absolute",
        inset: 0,
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gridTemplateRows: "repeat(3, 1fr)",
        gap: 16,
        padding: 40,
    };

    return (
        <div style={containerStyle}>
            {/* First item spans 2x2 */}
            {items[0] && (() => {
                const progress = spring({
                    frame: Math.max(0, frame - startFrame),
                    fps,
                    config: { damping: 15, stiffness: 80 },
                });
                return (
                    <div
                        style={{
                            gridColumn: "span 2",
                            gridRow: "span 2",
                            opacity: progress,
                            transform: `scale(${0.8 + progress * 0.2})`,
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                        }}
                    >
                        {items[0]}
                    </div>
                );
            })()}
            {/* Remaining items */}
            {items.slice(1).map((item, index) => {
                const itemStartFrame = startFrame + (index + 1) * 6;
                const progress = spring({
                    frame: Math.max(0, frame - itemStartFrame),
                    fps,
                    config: { damping: 15, stiffness: 80 },
                });
                const offsetX = index % 2 === 0 ? -50 : 50;
                return (
                    <div
                        key={index}
                        style={{
                            opacity: progress,
                            transform: `translateX(${offsetX * (1 - progress)}px)`,
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                        }}
                    >
                        {item}
                    </div>
                );
            })}
        </div>
    );
};

interface MasonryLikeGridProps {
    leftColumn: React.ReactNode[];
    rightColumn: React.ReactNode[];
    startFrame?: number;
}

export const MasonryLikeGrid: React.FC<MasonryLikeGridProps> = ({
    leftColumn,
    rightColumn,
    startFrame = 0,
}) => {
    return (
        <GridLayout
            columns="1fr 1fr"
            rows="auto"
            startFrame={startFrame}
            staggerDelay={10}
            gap={24}
        >
            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                {leftColumn}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 24, marginTop: 60 }}>
                {rightColumn}
            </div>
        </GridLayout>
    );
};

// Export GridCell for custom usage
export { GridCell };

export default GridLayout;
