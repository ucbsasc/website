import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Link,
  Typography,
} from '@mui/material';

type SeamRecruitModalProps = {
  open: boolean;
  onClose: () => void;
};

const SeamRecruitModal = ({ open, onClose }: SeamRecruitModalProps) => {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>SEAM 2027 mentor applications are open</DialogTitle>
      <DialogContent dividers>
        <Typography variant="body1" sx={{ mb: 2 }}>
          SEAM mentors work with Southeast Asian high schoolers from spring into summer, helping with
          college apps and financial aid. The program wraps up with a few days on campus. Applications
          are open through Sunday, Jan. 31.
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Questions? DM{' '}
          <Link href="https://www.instagram.com/ucbseam" target="_blank" rel="noopener">
            @ucbseam
          </Link>{' '}
          or{' '}
          <Link href="https://www.instagram.com/ucbsasc" target="_blank" rel="noopener">
            @ucbsasc
          </Link>{' '}
          on Instagram.
        </Typography>
      </DialogContent>
      <DialogActions sx={{ flexWrap: 'wrap', gap: 1.5, justifyContent: 'flex-end', px: 3, py: 2 }}>
        <Button onClick={onClose} color="inherit">
          Not now
        </Button>
        {/* /seam is proxied to a separate Netlify site, so this needs a full page load */}
        <Button component="a" href="/seam" variant="contained" color="primary" onClick={onClose}>
          Apply to mentor
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default SeamRecruitModal;
