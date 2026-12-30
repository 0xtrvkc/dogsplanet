// What happens in the sky at round scores (showStep in src/main.js), painted by the shader of the sky. c: the sky there. p: where, 0 0 is the horizon straight ahead, a phone shows .3 to each side and .5 up. t: seconds, for 8 of them. a: 0 to 1.
// h(vec2) gives a random number. No flashes, nothing red.
export const skyShow = `
  vec3 skyShow(vec3 c,vec2 p,float t,float a){ // paper lanterns that rise, near ones and far ones
    for(int i=0;i<3;i++){float f=float(i),z=6.5+f*4.5;vec2 g=vec2(p.x+sin(t*.4+f*2.)*.012,p.y-t*(.085-f*.02)+.55)*z,q=floor(g);float n=h(q+f*19.);if(n<.52||q.y>z*.52)continue;vec2 v=fract(g)-.5-(vec2(h(q+3.),h(q+7.))-.5)*.4;v.x+=sin(t*.9+n*30.)*.03;
      float y=clamp((v.y+.2)/.4,0.,1.),b=max(abs(v.x)-mix(.1,.15,y),abs(v.y)-.19),in1=smoothstep(.025,-.01,b);vec3 w=mix(vec3(1.9,1.25,.45),vec3(1.35,.62,.28),y);
      c=mix(c,w,in1*a*(1.-f*.12));c+=vec3(1.,.6,.22)*.16*a*smoothstep(.42,.1,length(v))*(1.-in1);}
    return c;}
`;
