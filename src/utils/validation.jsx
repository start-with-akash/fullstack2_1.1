// utils/validation.js
const platformConfigs = {
  twitter: {
    label: 'Twitter',
    maxLength: 280,
    validate: (content) => {
      if (content.length === 0) {
        return { isValid: false, error: 'Content cannot be empty' };
      }
      if (content.length > 280) {
        return { isValid: false, error: `Twitter limit is 280 characters (currently ${content.length})` };
      }
      const mentions = (content.match(/@/g) || []).length;
      if (mentions > 5) {
        return { isValid: false, error: 'Maximum 5 mentions allowed' };
      }
      return { isValid: true, error: '' };
    }
  },
  linkedin: {
    label: 'LinkedIn',
    maxLength: 3000,
    validate: (content) => {
      if (content.length === 0) {
        return { isValid: false, error: 'Content cannot be empty' };
      }
      if (content.length > 3000) {
        return { isValid: false, error: `LinkedIn limit is 3000 characters (currently ${content.length})` };
      }
      return { isValid: true, error: '' };
    }
  },
  instagram: {
    label: 'Instagram',
    maxLength: 2200,
    validate: (content) => {
      if (content.length === 0) {
        return { isValid: false, error: 'Content cannot be empty' };
      }
      if (content.length > 2200) {
        return { isValid: false, error: `Instagram limit is 2200 characters (currently ${content.length})` };
      }
      const hashtags = (content.match(/#/g) || []).length;
      if (hashtags > 30) {
        return { isValid: false, error: 'Maximum 30 hashtags allowed' };
      }
      return { isValid: true, error: '' };
    }
  }
};

export const getPlatformConfig = (platform) => {
  return platformConfigs[platform] || platformConfigs.twitter;
};

export const validateContent = (content, platform) => {
  const config = getPlatformConfig(platform);
  return config.validate(content);
};