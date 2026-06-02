import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { fadeUp } from '../utils/animation';
import { MapPin, Search, Phone, Clock, Navigation } from 'lucide-react';
import { SEO } from '../components/SEO';

interface Agent {
  id: string;
  name: string;
  address: string;
  phone: string;
  hours: string;
  state: string;
  township: string;
  lat?: number;
  lng?: number;
}

export function AgentFinder() {
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedState, setSelectedState] = useState('all');

  // Mock data - sẽ thay bằng API call khi API hoạt động
  const states = [
    'Yangon', 'Mandalay', 'Naypyidaw', 'Shan State', 'Kachin State',
    'Kayah State', 'Kayin State', 'Chin State', 'Mon State', 'Rakhine State',
    'Sagaing Region', 'Tanintharyi Region', 'Bago Region', 'Magway Region', 'Ayeyarwady Region'
  ];

  const mockAgents: Agent[] = [
    {
      id: '1',
      name: 'MytelPay Agent - Hledan Center',
      address: 'No. 123, Hledan Road, Kamayut Township',
      phone: '09 123 456 789',
      hours: '9:00 AM - 6:00 PM',
      state: 'Yangon',
      township: 'Kamayut'
    },
    {
      id: '2',
      name: 'MytelPay Service Point - Downtown',
      address: 'No. 456, Sule Pagoda Road, Kyauktada Township',
      phone: '09 987 654 321',
      hours: '8:00 AM - 8:00 PM',
      state: 'Yangon',
      township: 'Kyauktada'
    },
    {
      id: '3',
      name: 'MytelPay Agent - Aung San Stadium',
      address: 'No. 789, Bogyoke Aung San Road, Mingalar Taung Nyunt',
      phone: '09 111 222 333',
      hours: '9:00 AM - 7:00 PM',
      state: 'Yangon',
      township: 'Mingalar Taung Nyunt'
    },
    {
      id: '4',
      name: 'MytelPay Service Center - Mandalay',
      address: 'No. 321, 80th Street, Chan Aye Thar Zan Township',
      phone: '09 444 555 666',
      hours: '8:30 AM - 6:30 PM',
      state: 'Mandalay',
      township: 'Chan Aye Thar Zan'
    },
    {
      id: '5',
      name: 'MytelPay Agent - Naypyidaw',
      address: 'No. 654, Yarza Thingaha Road, Zabuthiri Township',
      phone: '09 777 888 999',
      hours: '9:00 AM - 6:00 PM',
      state: 'Naypyidaw',
      township: 'Zabuthiri'
    }
  ];

  const filteredAgents = mockAgents.filter(agent => {
    const matchesSearch = agent.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         agent.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         agent.township.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesState = selectedState === 'all' || agent.state === selectedState;
    return matchesSearch && matchesState;
  });

  return (
    <>
    <SEO title="Find Agents" description="Find MytelPay agents near you..." canonicalPath="/agents" />
    <div className="w-full">
      <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="relative overflow-hidden bg-gradient-to-br from-[#D93079] to-[#A51F5D] py-20">
        <div className="container mx-auto px-4 text-center text-white">
          <MapPin className="h-20 w-20 mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Find MytelPay Agents
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
            Locate the nearest MytelPay agent for cash-in, cash-out, and other services
          </p>
        </div>
      </motion.section>

      <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="glass-card rounded-2xl shadow-xl p-6 md:p-8 mb-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search by name, address, or township..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 rounded-xl glass-input focus:outline-none transition-all"
                  />
                </div>

                <select
                  value={selectedState}
                  onChange={(e) => setSelectedState(e.target.value)}
                  className="px-4 py-4 rounded-xl glass-input focus:outline-none transition-all"
                >
                  <option value="all">All States/Regions</option>
                  {states.map((state) => (
                    <option key={state} value={state}>{state}</option>
                  ))}
                </select>
              </div>

              <div className="mt-4 text-sm text-gray-600">
                Found <span className="font-semibold text-[#D93079]">{filteredAgents.length}</span> agent(s)
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredAgents.map((agent) => (
                <div
                  key={agent.id}
                  className="glass-card rounded-2xl p-6 hover:shadow-2xl transition-all"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-pink-50 flex-shrink-0">
                      <MapPin className="h-6 w-6 text-[#D93079]" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-lg mb-1 text-gray-900">
                        {agent.name}
                      </h3>
                      <div className="inline-block px-2 py-1 rounded-full text-xs font-medium bg-pink-50 text-[#D93079]">
                        {agent.state}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <Navigation className="h-4 w-4 text-gray-400 mt-1 flex-shrink-0" />
                      <p className="text-sm text-gray-600">{agent.address}</p>
                    </div>

                    <div className="flex items-center gap-3">
                      <Phone className="h-4 w-4 text-gray-400 flex-shrink-0" />
                      <a href={`tel:${agent.phone}`} className="text-sm text-gray-600 hover:text-[#D93079] transition-colors">
                        {agent.phone}
                      </a>
                    </div>

                    <div className="flex items-center gap-3">
                      <Clock className="h-4 w-4 text-gray-400 flex-shrink-0" />
                      <p className="text-sm text-gray-600">{agent.hours}</p>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-gray-100">
                    <button className="w-full px-4 py-3 rounded-xl bg-pink-50 text-[#D93079] font-semibold hover:bg-[#D93079] hover:text-white transition-all">
                      Get Directions
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {filteredAgents.length === 0 && (
              <div className="text-center py-16">
                <MapPin className="h-16 w-16 mx-auto mb-4 text-gray-300" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  No agents found
                </h3>
                <p className="text-gray-600">
                  Try adjusting your search criteria
                </p>
              </div>
            )}
          </div>
        </div>
      </motion.section>

      <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto glass-card rounded-3xl p-12 shadow-xl text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
              Can't Find an Agent Nearby?
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Contact our customer support team for assistance
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:999"
                className="inline-flex items-center justify-center gap-3 px-10 py-5 rounded-xl bg-[#D93079] text-white font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              >
                <Phone className="h-5 w-5" />
                Call 999
              </a>
              <a
                href="tel:09688000999"
                className="inline-flex items-center justify-center gap-3 px-10 py-5 rounded-xl glass-card text-gray-700 font-semibold text-lg transition-all duration-300 hover:text-[#D93079]"
              >
                <Phone className="h-5 w-5" />
                09 688 000 999
              </a>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
    </>
  );
}
