// Status color mapping for project badges
// LIVE = vivid pink (FF2E96), GITHUB = cyan (00E5FF), HACKATHON = soft pink (FFB8DB)

export const statusColors: Record<
  string,
  { border: string; text: string; bg: string }
> = {
  LIVE: {
    border: 'border-[#FF2E96]/40',
    text: 'text-[#FF2E96]',
    bg: 'bg-[#FF2E96]/10',
  },
  GITHUB: {
    border: 'border-[#00E5FF]/40',
    text: 'text-[#00E5FF]',
    bg: 'bg-[#00E5FF]/10',
  },
  HACKATHON: {
    border: 'border-[#FFB8DB]/40',
    text: 'text-[#FFB8DB]',
    bg: 'bg-[#FFB8DB]/10',
  },
};

export function getStatusClasses(status: string): string {
  const colors = statusColors[status] || statusColors.LIVE;
  return `${colors.border} ${colors.text} ${colors.bg}`;
}
