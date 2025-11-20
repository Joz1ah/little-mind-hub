import { motion } from 'framer-motion';
import { Calendar, Clock, User, CheckCircle, CreditCard } from 'lucide-react';
import { useState } from 'react';

const SchedulingPage = () => {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedCenter, setSelectedCenter] = useState('');
  const [selectedPlan, setSelectedPlan] = useState('');

  const centers = [
    'Kumon Angeles City Center',
    'Kidzoona SM Clark',
    'Little Genius Learning Center',
  ];

  const timeSlots = [
    '9:00 AM', '10:00 AM', '11:00 AM', 
    '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM'
  ];

  const subscriptionPlans = [
    { id: 'basic', name: 'Basic Plan', sessions: '2x per week', price: '₱2,500', features: ['2 sessions per week', 'Online resources', 'Progress reports'] },
    { id: 'standard', name: 'Standard Plan', sessions: '3x per week', price: '₱3,500', features: ['3 sessions per week', 'Online resources', 'Progress reports', 'Priority support'], popular: true },
    { id: 'premium', name: 'Premium Plan', sessions: '5x per week', price: '₱5,000', features: ['5 sessions per week', 'Online resources', 'Progress reports', '24/7 support', 'Free materials'] },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Appointment scheduled successfully!');
  };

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
            Schedule a <span className="gradient-text">Visit</span> 📅
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Book a tour or trial session at your preferred learning center!
          </p>
        </motion.div>

        {/* Subscription Plans */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-center mb-8">Choose Your Plan</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {subscriptionPlans.map((plan, index) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                whileHover={{ scale: 1.03, y: -5 }}
                onClick={() => setSelectedPlan(plan.id)}
                className={`glass-effect rounded-3xl p-8 cursor-pointer transition-all relative ${
                  selectedPlan === plan.id ? 'ring-4 ring-button-blue' : ''
                } ${plan.popular ? 'border-2 border-button-blue' : ''}`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 py-1 bg-button-blue text-white rounded-full text-sm font-bold">
                    Most Popular
                  </div>
                )}
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">{plan.sessions}</p>
                  <div className="text-4xl font-bold gradient-text mb-2">{plan.price}</div>
                  <p className="text-sm text-gray-500">per month</p>
                </div>
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-button-blue flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-full px-6 py-3 rounded-full font-semibold transition-all flex items-center justify-center gap-2 ${
                    selectedPlan === plan.id
                      ? 'bg-button-blue text-white shadow-lg'
                      : 'glass-effect hover:shadow-lg'
                  }`}
                >
                  <CreditCard className="w-5 h-5" />
                  {selectedPlan === plan.id ? 'Selected' : 'Select Plan'}
                </motion.button>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Booking Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-effect rounded-3xl p-8"
          >
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Calendar className="w-6 h-6 text-button-blue" />
              Book Your Visit
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold mb-2">Child's Name</label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 rounded-xl glass-effect border-2 border-transparent focus:border-button-blue focus:outline-none transition-all"
                  placeholder="Enter child's name"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Child's Age</label>
                <input
                  type="number"
                  required
                  min="2"
                  max="12"
                  className="w-full px-4 py-3 rounded-xl glass-effect border-2 border-transparent focus:border-button-blue focus:outline-none transition-all"
                  placeholder="Age"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Select Center</label>
                <select
                  required
                  value={selectedCenter}
                  onChange={(e) => setSelectedCenter(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl glass-effect border-2 border-transparent focus:border-button-blue focus:outline-none transition-all"
                >
                  <option value="">Choose a center</option>
                  {centers.map((center) => (
                    <option key={center} value={center}>{center}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Preferred Date</label>
                <input
                  type="date"
                  required
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-3 rounded-xl glass-effect border-2 border-transparent focus:border-button-blue focus:outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Preferred Time</label>
                <div className="grid grid-cols-3 gap-2">
                  {timeSlots.map((time) => (
                    <button
                      key={time}
                      type="button"
                      onClick={() => setSelectedTime(time)}
                      className={`px-4 py-2 rounded-xl font-medium transition-all ${
                        selectedTime === time
                          ? 'bg-button-blue text-white shadow-md'
                          : 'glass-effect hover:scale-105'
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Parent's Email</label>
                <input
                  type="email"
                  required
                  className="w-full px-4 py-3 rounded-xl glass-effect border-2 border-transparent focus:border-button-blue focus:outline-none transition-all"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Phone Number</label>
                <input
                  type="tel"
                  required
                  className="w-full px-4 py-3 rounded-xl glass-effect border-2 border-transparent focus:border-button-blue focus:outline-none transition-all"
                  placeholder="+63 XXX XXX XXXX"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full px-6 py-4 bg-button-blue hover:bg-button-hover text-white rounded-full font-semibold shadow-lg transition-all flex items-center justify-center gap-2 text-lg"
              >
                <CheckCircle className="w-5 h-5" />
                Schedule Appointment
              </motion.button>
            </form>
          </motion.div>

          {/* Info Panel */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="glass-effect rounded-3xl p-8">
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Clock className="w-6 h-6 text-button-blue" />
                What to Expect
              </h3>
              <ul className="space-y-3 text-gray-600 dark:text-gray-400">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-button-blue mt-0.5 flex-shrink-0" />
                  <span>30-minute tour of the facility</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-button-blue mt-0.5 flex-shrink-0" />
                  <span>Meet with qualified instructors</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-button-blue mt-0.5 flex-shrink-0" />
                  <span>Free trial session for your child</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-button-blue mt-0.5 flex-shrink-0" />
                  <span>Discussion of learning programs</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-button-blue mt-0.5 flex-shrink-0" />
                  <span>Q&A with staff members</span>
                </li>
              </ul>
            </div>

            <div className="glass-effect rounded-3xl p-8">
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <User className="w-6 h-6 text-button-blue" />
                Why Choose Us?
              </h3>
              <ul className="space-y-3 text-gray-600 dark:text-gray-400">
                <li className="flex items-start gap-2">
                  <span className="text-2xl">🏆</span>
                  <span>Award-winning curriculum</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-2xl">👨‍🏫</span>
                  <span>Certified instructors</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-2xl">🎯</span>
                  <span>Personalized learning paths</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-2xl">🌟</span>
                  <span>97% parent satisfaction</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default SchedulingPage;
