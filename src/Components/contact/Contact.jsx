import './contact.css'
import { useForm, ValidationError } from '@formspree/react';
import Lottie from "lottie-react";
import doneAnimation from '../../animation/done.json'
import contactAnimation from '../../animation/contact.json'
import { motion } from "framer-motion";

export default function Contact() {

  const [state, handleSubmit] = useForm("myzzyvzy");

  return (
    <section className='contact-us'>

      {/* TITLE */}
      <motion.h1 
        className='title'
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        📩 Contact Me
      </motion.h1>

      <p className='sub-title'>
        Feel free to reach out — I’d love to hear from you.
      </p>

      <div className="contact-container">

        {/* FORM */}
        <motion.form
          onSubmit={handleSubmit}
          className='form'
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >

          <div className='field'>
            <label>Email Address</label>
            <input
              required
              type="email"
              name='email'
              placeholder="Enter your email"
            />
            <ValidationError prefix="Email" field="email" errors={state.errors} />
          </div>

          <div className='field'>
            <label>Your Message</label>
            <textarea
              required
              name="message"
              placeholder="Write your message..."
            ></textarea>
            <ValidationError prefix="Message" field="message" errors={state.errors} />
          </div>

          <button type="submit" disabled={state.submitting} className='submit'>
            {state.submitting ? "Sending..." : "Send Message"}
          </button>

          {state.succeeded && (
            <div className='success'>
              <Lottie loop={false} style={{ height: 35 }} animationData={doneAnimation} />
              <span>Message sent successfully 👌</span>
            </div>
          )}

        </motion.form>

        {/* ANIMATION */}
        <motion.div
          className="animation"
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Lottie
            className='contact-animation'
            loop={true}
            animationData={contactAnimation}
          />
        </motion.div>

      </div>
    </section>
  )
}