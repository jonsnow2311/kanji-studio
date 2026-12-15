import { GenkiChapterId, GenkiDrillItem, GenkiTopicModule } from '../types/genki';
import { CH1_EXTENSIVE_TEST, CH1_TOPICS } from './genkiCh1Data';
import { CH2_EXTENSIVE_TEST, CH2_TOPICS } from './genkiCh2Data';

export const GENKI_TOPICS: GenkiTopicModule[] = [...CH1_TOPICS, ...CH2_TOPICS];

// Flatten all inline topic drills into a unified pool for Chapter Randomizers
export const GENKI_ALL_DRILLS: GenkiDrillItem[] = GENKI_TOPICS.flatMap(
  (topic) => topic.inlineDrills
);

export const GENKI_CHAPTER_TESTS: Record<GenkiChapterId, GenkiDrillItem[]> = {
  ch1: CH1_EXTENSIVE_TEST,
  ch2: CH2_EXTENSIVE_TEST,
};
