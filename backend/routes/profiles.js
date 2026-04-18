import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
const router = express.Router();

const sampleProfiles = [
  { id:1, name:'Priya Sharma', age:26, city:'Hyderabad', profession:'Software Engineer' },
  { id:2, name:'Ananya Reddy', age:24, city:'Bangalore', profession:'Doctor' }
];

router.get('/', protect, (req, res) => {
  res.json(sampleProfiles);
});

export default router;
