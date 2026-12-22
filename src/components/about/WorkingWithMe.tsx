
import React from 'react';
import { motion } from 'framer-motion';
import { Eye, FileText, MessageCircle, Zap } from 'lucide-react';

/* Three of these four cards were claims any site could make ("Rapid Delivery",
   "Collaborative Approach", "Results-Driven"). Replaced 2026-12-22 with terms the
   service pages already state, so a buyer can hold the engagement to them. */
const WorkingWithMe: React.FC = () => {
  const benefits = [
    {
      icon: Zap,
      title: "Design and build, one person",
      description: "The person who decides how it should work is the person who writes the code, so nothing is lost in handoff"
    },
    {
      icon: FileText,
      title: "Scope in writing first",
      description: "A call, then a written scope with the number in it, before any money changes hands"
    },
    {
      icon: Eye,
      title: "Something to open every cycle",
      description: "Work lands in small pieces at a preview URL you can open, rather than in one reveal at the end"
    },
    {
      icon: MessageCircle,
      title: "A straight answer on fit",
      description: "If I am not the right person I will say so on the call, and point you at someone better suited if I know one"
    }
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.6 }}
      className="mb-16"
    >
      <div className="bg-white rounded-2xl p-8 lg:p-12 shadow-lg">
        <h2 className="text-2xl font-bold text-gray-900 mb-8 font-display">Working With Me</h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div key={index} className="flex gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 font-display">{benefit.title}</h3>
                  <p className="text-gray-700">{benefit.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
};

export default WorkingWithMe;
