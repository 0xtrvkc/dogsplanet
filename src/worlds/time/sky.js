// What happens in the sky at round scores (showStep in src/main.js), painted by the shader of the sky. c: the sky there. p: where, 0 0 is the horizon straight ahead, a phone shows .3 to each side and .5 up. t: seconds, for 8 of them. a: 0 to 1.
// h(vec2) gives a random number. No flashes, nothing red.
export const skyShow = `
  vec3 skyShow(vec3 c,vec2 p,float t,float a){ // a clock of light whose hands race round, and rings that run away from it
    vec2 v=p-vec2(0.,.31);float r=length(v);if(r>.36)return c;float an=atan(v.x,v.y),R=.135*smoothstep(0.,1.2,t);vec3 G=vec3(1.6,1.2,.5),B=vec3(.5,1.25,1.5);float k=smoothstep(.004,.0,abs(r-R))+.6*smoothstep(.0025,0.,abs(r-R*.88));
    float tk=abs(fract(an/6.2832*12.+.5)-.5)*.5236*r;k+=smoothstep(.004,.001,tk)*step(R*.72,r)*step(r,R*.85);
    for(int i=0;i<2;i++){float q=i==0?t*2.2+t*t*.12:t*.35;vec2 o=vec2(sin(q),cos(q));float l=dot(v,o);k+=smoothstep(.0045,.001,abs(v.x*o.y-v.y*o.x))*step(0.,l)*step(l,R*(i==0?.68:.45));}
    c=mix(c,G,clamp(k,0.,1.)*a);
    for(int i=0;i<3;i++){float q=fract(t*.3+float(i)/3.),s=R+q*.22;c=mix(c,B,smoothstep(.006,0.,abs(r-s))*(.35+.65*step(.5,fract(an*3.8197+q*2.)))*(1.-q)*.7*a*smoothstep(1.,1.6,t));}
    return c;}
`;
