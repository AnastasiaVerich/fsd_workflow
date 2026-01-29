import { useCountryValue } from '../model/selectors/getCounterValue/getCounterValue.ts';
import { useCounterActions } from '../model/slice/counterSlice.ts';
import { VStack } from '../../../shared/ui/Stack/VStack/VStack.tsx';
import { Button } from '../../../shared/ui/Stack/Button/Button.tsx';
import { HStack } from '../../../shared/ui/Stack/HStack/HStack.tsx';

export const Counter = () => {
    const counter = useCountryValue();
    const { increment, decrement, reset } = useCounterActions();

    const handleIncrement = ()=>{
        increment();
    };
    const handleDecrement = ()=>{
        decrement();
    };
    const handleReset = ()=>{
        reset();
    };

    return (
        <VStack>
            {counter}
            <HStack gap={'4'}>
                <Button onClick={handleIncrement}>+</Button>
                <Button onClick={handleDecrement}>-</Button>
            </HStack>
            <Button onClick={handleReset}>reset</Button>
        </VStack>
    );

};