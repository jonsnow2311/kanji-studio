import { GenkiChapterId, GenkiDayModule, GenkiDrillItem } from '../types/genki';
import { CH1_DAYS, CH1_DRILLS, CH1_EXTENSIVE_TEST } from './genkiCh1Data';
import { CH2_DAYS, CH2_DRILLS, CH2_EXTENSIVE_TEST } from './genkiCh2Data';

export const GENKI_DAYS: GenkiDayModule[] = [...CH1_DAYS, ...CH2_DAYS];

export const GENKI_DRILLS: GenkiDrillItem[] = [...CH1_DRILLS, ...CH2_DRILLS];

export const GENKI_CHAPTER_TESTS: Record<GenkiChapterId, GenkiDrillItem[]> = {
  ch1: CH1_EXTENSIVE_TEST,
  ch2: CH2_EXTENSIVE_TEST,
};
