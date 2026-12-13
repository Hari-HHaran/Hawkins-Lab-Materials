import LearningExperiment from '../../components/simulations/LearningExperiment.vue'
import { slides } from './slides.js'

export default {
  slides,
  simulation: LearningExperiment,
  resources: [
    { label: 'Attendance dataset · CSV', path: 'datasets/week-01-attendance.csv' },
    { label: 'Starter notebook · Open in Colab or VS Code', path: 'labs/week-01/attendance-starter.ipynb' },
    { label: 'Student worksheet · Markdown', path: 'labs/week-01/student-worksheet.md' },
    { label: 'Team challenge · Markdown', path: 'labs/week-01/challenge-brief.md' },
  ],
}
