// What happens in the sky at round scores (showStep in src/main.js), painted by the shader of the sky. c: the sky there. p: where, 0 0 is the horizon straight ahead, a phone shows .3 to each side and .5 up. t: seconds, for 8 of them. a: 0 to 1.
// h(vec2) gives a random number. No flashes, nothing red.
export const skyShow = `
  vec3 skyShow(vec3 c,vec2 p,float t,float a){ // fireworks: gold, green, ice blue and pink
    for(int i=0;i<7;i++){float f=float(i),q=(t-.2-f*.85)/1.9;if(q<=0.||q>=1.)continue;vec2 o=vec2((h(vec2(f,3.))-.5)*.46,.17+.18*h(vec2(f,8.))),v=p-o;float up=smoothstep(0.,.18,q),R=(.1+.06*h(vec2(f,5.)))*(1.-exp(-5.*max(q-.12,0.)));
      vec3 w=i%4==0?vec3(1.5,1.05,.4):i%4==1?vec3(.45,1.35,.65):i%4==2?vec3(.55,1.,1.6):vec3(1.5,.6,1.1);
      if(q<.14){float y=mix(.05,o.y,q/.14);c+=vec3(1.4,1.1,.6)*a*smoothstep(.006,.0,abs(v.x))*smoothstep(.07,0.,abs(p.y-y+.05));continue;}
      v.y+=.05*q*q;float r=length(v);if(r>R+.02)continue;float g=smoothstep(1.,.45,q)*a;
      for(int k=0;k<2;k++){float n=k==0?18.:11.,u=(atan(v.y,v.x)/6.2832+.5)*n+f*.3,s=k==0?R:R*.58,w1=abs(fract(u)-.5)*6.2832/n*r;float dot1=smoothstep(.0085,.001,length(vec2(w1,r-s))),tail=smoothstep(.0035,0.,w1)*smoothstep(s*.35,s,r)*step(r,s);c=mix(c,w*1.6,clamp(dot1+tail*.5,0.,1.)*g);}
      c+=w*.1*g*smoothstep(R*1.1,0.,r);}
    return c;}
`;
