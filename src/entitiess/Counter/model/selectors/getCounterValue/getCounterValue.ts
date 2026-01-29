import { useAppSelector } from '../../../../../shared/lib/hooks/useAppSelector.ts';

export const useCountryValue = ()=>useAppSelector(s=>s.counter.value);