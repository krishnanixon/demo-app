import { getStorybookUI } from '@storybook/react-native';
import './stories/Button.stories';
import './stories/Card.stories';
import './stories/Input.stories';
import './stories/KpiCard.stories';
import './stories/Chart.stories';

const StorybookUIRoot = getStorybookUI({});

export default StorybookUIRoot;
