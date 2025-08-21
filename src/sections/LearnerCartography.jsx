import { MapPin } from 'lucide-react';
import { useState } from 'react';
import { Section } from '../components/primitives/Section';
import { ThemedHeading } from '../components/primitives/ThemedHeading';
import { ThemedIcon } from '../components/primitives/ThemedIcon';

const personas = [
	{
		id: 'maya',
		name: 'Maya',
		need: 'Visual learner needing structure',
		tactic: 'Color-coded systems and visual schedules',
		image:
			'https://images.unsplash.com/photo-1594824694993-7e8db3d16b7f?w=80&h=80&fit=crop&crop=face',
		position: { x: '15%', y: '20%' },
	},
	{
		id: 'alex',
		name: 'Alex',
		need: 'Kinesthetic explorer',
		tactic: 'Movement breaks and hands-on activities',
		image:
			'https://images.unsplash.com/photo-1607153333879-c174d265f1d2?w=80&h=80&fit=crop&crop=face',
		position: { x: '65%', y: '15%' },
	},
	{
		id: 'jordan',
		name: 'Jordan',
		need: 'Analytical thinker',
		tactic: 'Step-by-step problem breakdowns',
		image:
			'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=80&h=80&fit=crop&crop=face',
		position: { x: '45%', y: '45%' },
	},
	{
		id: 'sam',
		name: 'Sam',
		need: 'Creative storyteller',
		tactic: 'Narrative-based learning connections',
		image:
			'https://images.unsplash.com/photo-1596815064285-45ed8a9c0463?w=80&h=80&fit=crop&crop=face',
		position: { x: '80%', y: '60%' },
	},
	{
		id: 'riley',
		name: 'Riley',
		need: 'Collaborative spirit',
		tactic: 'Peer partnerships and group projects',
		image:
			'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=80&h=80&fit=crop&crop=face',
		position: { x: '25%', y: '70%' },
	},
	{
		id: 'taylor',
		name: 'Taylor',
		need: 'Independent researcher',
		tactic: 'Choice boards and self-directed paths',
		image:
			'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face',
		position: { x: '70%', y: '35%' },
	},
];

export const LearnerCartography = () => {
	const [hoveredPersona, setHoveredPersona] = useState(null);

	return (
		<Section id="cartography" className="py-24">
			<div className="text-center mb-16">
				<ThemedHeading as="h2" className="text-4xl sm:text-5xl mb-6">
					Every Student, A Universe
				</ThemedHeading>
				<p className="text-xl text-gray-600 leading-[1.5] max-w-2xl mx-auto">
					Understanding individual learning landscapes to create personalized
					pathways for growth.
				</p>
			</div>

			<div className="relative max-w-4xl mx-auto">
				{/* Background Map Grid */}
				<div className="absolute inset-0 opacity-10">
					<svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
						<defs>
							<pattern
								id="grid"
								width="40"
								height="40"
								patternUnits="userSpaceOnUse"
							>
								<path
									d="M 40 0 L 0 0 0 40"
									fill="none"
									stroke="currentColor"
									strokeWidth="1"
								/>
							</pattern>
						</defs>
						<rect width="100%" height="100%" fill="url(#grid)" />
					</svg>
				</div>

				{/* Learner Map Container */}
				<div className="relative bg-gradient-to-br from-gray-50 to-white rounded-2xl border border-gray-200 p-8 sm:p-12 h-96 sm:h-[500px] overflow-hidden">
					{personas.map((persona) => {
						// Determine if the card should be shown on the left or right
						const showLeft = parseInt(persona.position.x) > 60;

						return (
							<div
								key={persona.id}
								className="absolute group"
								style={{
									left: persona.position.x,
									top: persona.position.y,
								}}
							>
								{/* Leader Line */}
								<svg
									className={`
                  absolute transition-all duration-300 pointer-events-none
                  ${hoveredPersona === persona.id ? 'stroke-[var(--theme-primary)] opacity-100' : 'stroke-gray-400 opacity-60'}
                `}
									style={{
										left: 0,
										top: 0,
										width: '120px',
										height: '60px',
										transform: showLeft ? 'scaleX(-1)' : undefined, // Flip line if card is left
									}}
								>
									<path
										d="M 0 30 Q 30 0, 60 30 Q 90 60, 120 30"
										fill="none"
										strokeWidth="2"
										strokeDasharray="4,4"
									/>
								</svg>

								{/* Pin */}
								<button
									className="absolute group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-primary)] focus-visible:ring-offset-2 rounded-full"
									style={{
										left: 0,
										top: 0,
										transform: 'translate(-50%, -50%)',
									}}
									onMouseEnter={() => setHoveredPersona(persona.id)}
									onMouseLeave={() => setHoveredPersona(null)}
									onFocus={() => setHoveredPersona(persona.id)}
									onBlur={() => setHoveredPersona(null)}
								>
									<div className="relative">
										<ThemedIcon icon={MapPin} size={24} className="drop-shadow-sm" />
										<img
											src={persona.image}
											alt={`${persona.name}'s profile`}
											className="absolute top-1 left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full object-cover border-2 border-white"
										/>
									</div>
								</button>

								{/* Persona Card */}
								<div
									className={`
                  absolute bg-white rounded-lg border border-gray-200 p-4 min-w-64
                  shadow-md transition-all duration-300 z-10
                  ${hoveredPersona === persona.id
										? 'opacity-100 translate-y-0 shadow-lg'
										: 'opacity-0 translate-y-2 pointer-events-none'
									}
                `}
									style={{
										left: showLeft ? '-290px' : '70px', // Adjust -290px if your card is wider/narrower
										top: '50%',
										transform: 'translateY(-50%)',
										textAlign: 'left',
									}}
								>
									<div className="flex items-start gap-3">
										<img
											src={persona.image}
											alt=""
											className="w-10 h-10 rounded-full object-cover flex-shrink-0"
										/>
										<div className="flex-1 min-w-0">
											<h3 className="font-semibold text-gray-900 mb-1">
												{persona.name}
											</h3>
											<div className="space-y-2 text-sm">
												<div>
													<span className="text-gray-500">Need:</span>
													<p className="text-gray-700">{persona.need}</p>
												</div>
												<div>
													<span className="text-gray-500">Tactic:</span>
													<p className="text-[var(--theme-primary-dark)] font-medium">
														{persona.tactic}
													</p>
												</div>
											</div>
										</div>
									</div>

									{/* Need → Tactic Label Band */}
									<div className="absolute -top-1 -right-1 bg-[var(--theme-primary)] text-white text-xs px-2 py-1 rounded-full">
										Need → Tactic
									</div>
								</div>
							</div>
						);
					})}
				</div>

				<p className="text-center text-gray-500 text-sm mt-6">
					Hover over pins to explore individual learning strategies
				</p>
			</div>
		</Section>
	);
};