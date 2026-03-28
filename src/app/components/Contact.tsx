import { useRef } from 'react';
import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const contactInfo = [
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'Location',
      content: '123 Gourmet Street, Culinary District, NY 10001',
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'Phone',
      content: '+1 (555) 123-4567',
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'Email',
      content: 'reservations@thering.com',
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'Hours',
      content: 'Mon-Sun: 5:00 PM - 11:00 PM',
    },
  ];

  return (
    <section id="contact" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-4">
            Visit Us
          </h2>
          <div className="h-1 w-20 bg-amber-500 mx-auto mb-6" />
          <p className="text-gray-400 max-w-2xl mx-auto">
            Reserve your table and experience the finest dining in the city.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Contact Info */}
          <div className="space-y-6">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-start gap-4 bg-zinc-900 p-6 rounded-lg hover:bg-zinc-800 transition-colors duration-300"
              >
                <div className="w-12 h-12 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-500 flex-shrink-0">
                  {info.icon}
                </div>
                <div>
                  <h3 className="text-white mb-1">{info.title}</h3>
                  <p className="text-gray-400 text-sm">{info.content}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Reservation Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-zinc-900 p-8 rounded-lg"
          >
            <h3 className="text-2xl text-white mb-6">Make a Reservation</h3>
            <form className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="First Name"
                  className="bg-zinc-800 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                />
                <input
                  type="text"
                  placeholder="Last Name"
                  className="bg-zinc-800 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                />
              </div>
              <input
                type="email"
                placeholder="Email"
                className="w-full bg-zinc-800 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full bg-zinc-800 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
              />
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="date"
                  className="bg-zinc-800 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                />
                <input
                  type="time"
                  className="bg-zinc-800 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                />
              </div>
              <select className="w-full bg-zinc-800 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all">
                <option>Number of Guests</option>
                <option>1 Person</option>
                <option>2 People</option>
                <option>3 People</option>
                <option>4 People</option>
                <option>5+ People</option>
              </select>
              <textarea
                placeholder="Special Requests"
                rows={3}
                className="w-full bg-zinc-800 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all resize-none"
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-amber-500 hover:bg-amber-600 text-black py-3 rounded-lg transition-colors duration-300"
              >
                Reserve Table
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}