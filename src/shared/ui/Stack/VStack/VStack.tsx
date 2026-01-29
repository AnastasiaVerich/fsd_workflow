import { Flex, type FlexProps } from '../Flex/Flex.tsx';

type HStackProps = Omit<FlexProps, 'direction'>

export const VStack = (props: HStackProps) => {
    const {
        align = 'center',
        ...otherProps
    } = props;

    return <Flex direction={'column'} align={align} {...otherProps}/>;
};