import express from 'express';
import Contact from '../models/Contact.js';

const router = express.Router();

router.post('/contacts', async (req, res) => {
  const { naam, email } = req.body;

  if (!naam || !naam.trim()) {
    return res.status(422).json({
      field: 'naam',
      message: 'Naam zaruri hai yaar'
    });
  }

  if (!email || !email.trim()) {
    return res.status(422).json({
      field: 'email',
      message: 'Email zaruri hai'
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(422).json({
      field: 'email',
      message: 'Sahi email daalo boss'
    });
  }

  try {
    const pehleSeHai = await Contact.findOne({ email: email.toLowerCase() });
    
    if (pehleSeHai) {
      return res.status(409).json({
        field: 'email',
        message: 'Ye email pehle se hai database mein'
      });
    }

    const nayaContact = new Contact({ naam, email });
    await nayaContact.save();

    res.status(201).json(nayaContact);
  } catch (galti) {
    if (galti.code === 11000) {
      return res.status(409).json({
        field: 'email',
        message: 'Ye email pehle se hai database mein'
      });
    }
    res.status(500).json({ message: 'Server mein dikkat hai' });
  }
});

export default router;