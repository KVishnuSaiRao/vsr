import * as React from 'react';
import { Box, Chip, Typography } from '@mui/material';

interface CardProps {
  analyticsData: any;
}

const Card: React.FC<CardProps> = ({ analyticsData }) => {
  const items = [
    { title: 'Event', name: 'eventCount' },
    { title: 'Info', name: 'infoCount' },
    { title: 'Error', name: 'errorCount' },
  ];

  function calculatePercentageIncrease(newCount: number, oldCount: number) {
    if (oldCount === 0) return newCount > 0 ? '100%' : '0%';
    return `${(((newCount - oldCount) / oldCount) * 100).toFixed(0)}%`;
  }

  return (
    <Box display="flex" gap={2} flexWrap="wrap">
      {items.map((item, index) => (
        <Box
          key={index}
          width={280}
          height={208}
          bgcolor="white"
          boxShadow={1}
          borderRadius={2}
          position="relative"
          p={2}
        >
          <Box>
            <Typography variant="h6">{item.title}</Typography>
            <Typography variant="h5" color="textSecondary">
              {analyticsData?.last30Days?.[item.name] ?? 0}
            </Typography>
          </Box>

          <Chip
            label={calculatePercentageIncrease(
              analyticsData?.last30Days?.[item.name] ?? 0,
              analyticsData?.beforeLast30Days?.[item.name] ?? 0
            )}
            color="success"
            size="small"
            variant="outlined"
            sx={{ position: 'absolute', top: '50%', right: 16, transform: 'translateY(-50%)' }}
          />

          <Typography variant="caption">Last 30 days</Typography>
        </Box>
      ))}
    </Box>
  );
};

export default Card;
