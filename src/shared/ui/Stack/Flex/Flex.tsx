import type { DetailedHTMLProps, HTMLAttributes, ReactNode } from 'react';
import cls from './Flex.module.css';
import { classNames, type Mods } from '../../../lib/classNames/classNames.ts';
 
export type FlexJustify = 'start' | 'end' | 'center' | 'between'
export type FlexAlign = 'start' | 'end' | 'center'
export type FlexDirection = 'row' | 'column'
export type FlexWrap = 'wrap' | 'nowrap'
export type FlexGap = '4' | '8'| '16'| '24'

const JUSTIFY_CLASSES: Record<FlexJustify, string> = {
    start:cls.justifyStart,
    end:cls.justifyEnd,
    center:cls.justifyCenter,
    between:cls.justifyBetween,
}; 

const ALIGN_CLASSES: Record<FlexAlign, string> = {
    start:cls.alignStart,
    end:cls.alignEnd,
    center:cls.alignCenter,
};

const DIRECTION_CLASSES: Record<FlexDirection, string> = {
    row:cls.directionRow,
    column:cls.directionColumn,
};

const WRAP_CLASSES: Record<FlexWrap, string> = {
    wrap:cls.wrapWrap,
    nowrap:cls.wrapNoWrap,
};

const GAP_CLASSES: Record<FlexGap, string> = {
    4:cls.gap4,
    8:cls.gap8,
    16:cls.gap16,
    24:cls.gap24,
};

type DivProps = DetailedHTMLProps<
    HTMLAttributes<HTMLDivElement>,
    HTMLDivElement
>;
export interface FlexProps extends DivProps {
    className?: string;
    children: ReactNode;
    justify?:FlexJustify;
    align?:FlexAlign;
    direction?:FlexDirection;
    wrap?:FlexWrap;
    gap?:FlexGap;
    max?:boolean;
}

export const Flex = (props:FlexProps)=>{
    const {
        className,
        children,
        justify = 'start',
        align = 'center',
        direction = 'row',
        wrap = 'nowrap',
        gap ,
        max,
        ...otherProps
    } = props;

    const classes = [
        className,
        JUSTIFY_CLASSES[justify],
        ALIGN_CLASSES[align],
        DIRECTION_CLASSES[direction],
        WRAP_CLASSES[wrap],
        gap && GAP_CLASSES[gap],
    ];

    const mods: Mods = {
        [cls.max]: max,
    };

    return (
        <div className={classNames(cls.Flex, mods, classes)} {...otherProps}>
            {children}
        </div>
    );
};