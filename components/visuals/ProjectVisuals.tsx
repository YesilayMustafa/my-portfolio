import React, { useEffect, useRef, useState } from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip } from 'recharts';
import * as d3 from 'd3';

// --- Visual 1: Mobile UI (CSS Only) ---
export const PhoneVisual: React.FC = () => (
  <div className="w-full h-full bg-coffee-100 dark:bg-neutral-800 flex items-center justify-center p-4">
    <div className="w-32 h-56 bg-white dark:bg-neutral-900 border-4 border-coffee-800 dark:border-neutral-700 rounded-2xl shadow-xl overflow-hidden relative flex flex-col">
      {/* Notch */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-4 bg-coffee-800 dark:bg-neutral-700 rounded-b-lg z-10"></div>
      
      {/* App UI Header */}
      <div className="h-12 bg-coffee-600 w-full mt-0 pt-4 px-2 flex items-center justify-between">
         <div className="w-4 h-4 rounded-full bg-coffee-400"></div>
         <div className="w-12 h-2 rounded bg-coffee-400/50"></div>
      </div>
      
      {/* App Content */}
      <div className="p-2 space-y-2 flex-1 bg-gray-50 dark:bg-neutral-800">
        <div className="h-20 bg-blue-100 dark:bg-blue-900/30 rounded-lg w-full flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-2 border-blue-400 border-t-transparent animate-spin"></div>
        </div>
        <div className="space-y-1">
           <div className="h-2 w-full bg-gray-200 dark:bg-neutral-700 rounded"></div>
           <div className="h-2 w-2/3 bg-gray-200 dark:bg-neutral-700 rounded"></div>
        </div>
        <div className="absolute bottom-2 right-2 w-8 h-8 bg-coffee-500 rounded-full shadow-lg"></div>
      </div>
    </div>
  </div>
);

// --- Visual 2: Pixel Art (SVG Grid) ---
export const PixelArtVisual: React.FC = () => {
  // Simple coffee cup pixel art map (1 = bean/dark, 2 = cup/light, 0 = empty)
  const grid = [
    [0,0,0,0,0,0,0,0,0,0],
    [0,0,0,1,0,1,0,0,0,0], // steam
    [0,0,1,0,1,0,1,0,0,0], // steam
    [0,0,0,0,0,0,0,0,0,0],
    [0,2,2,2,2,2,2,2,0,0], // rim
    [0,2,6,6,6,6,6,2,4,4], // body + handle
    [0,2,6,6,6,6,6,2,0,4], // body
    [0,2,6,6,6,6,6,2,4,4], // body + handle
    [0,0,2,2,2,2,2,0,0,0], // bottom
    [0,0,0,0,0,0,0,0,0,0], 
  ];

  return (
    <div className="w-full h-full bg-slate-800 flex items-center justify-center">
      <div className="grid grid-cols-10 gap-0.5 transform scale-150">
        {grid.flat().map((cell, i) => {
           let color = 'transparent';
           if (cell === 1) color = '#a8a29e'; // steam
           if (cell === 2) color = '#F5F5DC'; // cream
           if (cell === 6) color = '#6F4E37'; // coffee
           if (cell === 4) color = '#F5F5DC'; // handle
           
           return (
             <div 
               key={i} 
               className="w-2 h-2" 
               style={{ backgroundColor: color }}
             />
           );
        })}
      </div>
    </div>
  );
};

// --- Visual 3: Audio Waveform (Recharts) ---
export const AudioWaveformVisual: React.FC = () => {
  const data = Array.from({ length: 50 }, (_, i) => ({
    name: i,
    raw: Math.sin(i * 0.5) * 40 + 50 + (Math.random() * 20 - 10),
    filtered: Math.sin(i * 0.5) * 40 + 50
  }));

  return (
    <div className="w-full h-full bg-slate-900 p-2 flex flex-col justify-center">
      <p className="text-xs text-slate-400 font-mono mb-1 text-center">Noise Reduction Signal</p>
      <div className="h-32 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <Tooltip 
               contentStyle={{ backgroundColor: '#1e293b', border: 'none', color: '#fff', fontSize: '10px' }}
               itemStyle={{ color: '#fff' }}
            />
            <Line type="monotone" dataKey="raw" stroke="#475569" strokeWidth={1} dot={false} isAnimationActive={false} />
            <Line type="monotone" dataKey="filtered" stroke="#10b981" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

// --- Visual 4: Neural Network (D3 + React) ---
export const NeuralNetVisual: React.FC = () => {
    const svgRef = useRef<SVGSVGElement>(null);

    useEffect(() => {
        if (!svgRef.current) return;

        const width = 300;
        const height = 200;
        const svg = d3.select(svgRef.current);
        svg.selectAll("*").remove(); // Clear previous

        // Define layers
        const layers = [3, 4, 3, 2]; // input, hidden, hidden, output
        const nodes: { x: number, y: number, layer: number }[] = [];
        const links: { source: any, target: any, weight: number }[] = [];

        // Create nodes
        layers.forEach((nodeCount, layerIndex) => {
            const layerX = (width / (layers.length + 1)) * (layerIndex + 1);
            for (let i = 0; i < nodeCount; i++) {
                const nodeY = (height / (nodeCount + 1)) * (i + 1);
                nodes.push({ x: layerX, y: nodeY, layer: layerIndex });
            }
        });

        // Create links
        let nodeOffset = 0;
        layers.forEach((nodeCount, layerIndex) => {
            if (layerIndex < layers.length - 1) {
                for (let i = 0; i < nodeCount; i++) {
                     const sourceIndex = nodeOffset + i;
                     const nextLayerCount = layers[layerIndex + 1];
                     for (let j = 0; j < nextLayerCount; j++) {
                         const targetIndex = nodeOffset + nodeCount + j;
                         links.push({
                             source: nodes[sourceIndex],
                             target: nodes[targetIndex],
                             weight: Math.random()
                         });
                     }
                }
                nodeOffset += nodeCount;
            }
        });

        // Draw Links
        svg.selectAll("line")
            .data(links)
            .enter()
            .append("line")
            .attr("x1", d => d.source.x)
            .attr("y1", d => d.source.y)
            .attr("x2", d => d.target.x)
            .attr("y2", d => d.target.y)
            .attr("stroke", "#94a3b8")
            .attr("stroke-width", d => d.weight * 2)
            .attr("stroke-opacity", 0.4);

        // Draw Nodes
        svg.selectAll("circle")
            .data(nodes)
            .enter()
            .append("circle")
            .attr("cx", d => d.x)
            .attr("cy", d => d.y)
            .attr("r", 6)
            .attr("fill", d => d.layer === 0 ? "#60a5fa" : d.layer === layers.length - 1 ? "#f472b6" : "#e2e8f0")
            .attr("stroke", "#1e293b")
            .attr("stroke-width", 2);

        // Simple animation pulse
        const animate = () => {
             svg.selectAll("line")
                .transition()
                .duration(2000)
                .attr("stroke-opacity", () => 0.2 + Math.random() * 0.5)
                .on("end", animate);
        };
        animate();

    }, []);

    return (
        <div className="w-full h-full bg-slate-900 flex items-center justify-center overflow-hidden">
             <svg ref={svgRef} width="100%" height="100%" viewBox="0 0 300 200" preserveAspectRatio="xMidYMid meet"></svg>
        </div>
    );
};