import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Navigation } from 'lucide-react';
import { useState } from 'react';

const MapsPage = () => {
  const centers = [
    {
      id: '1',
      name: 'Kumon Angeles City Center',
      type: 'Kumon',
      address: 'Nepo Mall, Angeles City, Pampanga',
      phone: '+63 917 123 4567',
      hours: 'Mon-Fri: 9AM-6PM, Sat: 9AM-3PM',
      lat: 15.1450,
      lng: 120.5892,
    },
    {
      id: '2',
      name: 'Kidzoona SM Clark',
      type: 'Kidzoona',
      address: 'SM City Clark, Angeles City, Pampanga',
      phone: '+63 917 234 5678',
      hours: 'Daily: 10AM-8PM',
      lat: 15.1772,
      lng: 120.5891,
    },
    {
      id: '3',
      name: 'Little Genius Learning Center',
      type: 'Other',
      address: 'MacArthur Highway, Angeles City, Pampanga',
      phone: '+63 917 345 6789',
      hours: 'Mon-Sat: 8AM-5PM',
      lat: 15.1500,
      lng: 120.5850,
    },
    {
      id: '4',
      name: 'Mathnasium Learning Center',
      type: 'Other',
      address: 'Marquee Mall, Angeles City, Pampanga',
      phone: '+63 917 456 7890',
      hours: 'Mon-Sat: 10AM-7PM',
      lat: 15.1380,
      lng: 120.5920,
    },
  ];

  const [selectedCenter, setSelectedCenter] = useState(centers[0]);

  return (
    <div className="min-h-screen pt-32 pb-20 section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold mb-6">
            Find <span className="gradient-text">Learning Centers</span> 📍
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Discover Kumon, Kidzoona, and other learning centers near you!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Centers List */}
          <div className="lg:col-span-1 space-y-4">
            {centers.map((center) => (
              <motion.div
                key={center.id}
                whileHover={{ scale: 1.02 }}
                onClick={() => setSelectedCenter(center)}
                className={`glass-effect rounded-2xl p-6 cursor-pointer transition-all ${
                  selectedCenter.id === center.id ? 'ring-2 ring-button-blue' : ''
                }`}
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-10 h-10 bg-gradient-button rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg mb-1">{center.name}</h3>
                    <span className="px-3 py-1 bg-button-blue/20 rounded-full text-xs font-semibold">
                      {center.type}
                    </span>
                  </div>
                </div>
                
                <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <p className="flex items-start gap-2">
                    <Navigation className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    {center.address}
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone className="w-4 h-4 flex-shrink-0" />
                    {center.phone}
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock className="w-4 h-4 flex-shrink-0" />
                    {center.hours}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Google Maps */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="lg:col-span-2 glass-effect rounded-3xl overflow-hidden h-[600px]"
          >
            <iframe
              src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d123823.0!2d${selectedCenter.lng}!3d${selectedCenter.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTXCsDA4JzQyLjAiTiAxMjDCsDM1JzIxLjEiRQ!5e0!3m2!1sen!2sph!4v1234567890123!5m2!1sen!2sph`}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`Map showing ${selectedCenter.name}`}
            />
          </motion.div>
        </div>

        {/* Info Banner */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-12 glass-effect rounded-3xl p-8 text-center"
        >
          <h3 className="text-2xl font-bold mb-4">Want to add your center?</h3>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-6">
            If you run a learning center and would like to be listed here, please get in touch with us!
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 bg-button-blue text-white rounded-full font-semibold hover:shadow-lg transition-shadow"
          >
            Contact Us
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default MapsPage;
