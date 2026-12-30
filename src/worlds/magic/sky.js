// What happens in the sky at round scores (showStep in src/main.js), painted by the shader of the sky. c: the sky there. p: where, 0 0 is the horizon straight ahead, a phone shows .3 to each side and .5 up. t: seconds, for 8 of them. a: 0 to 1.
// h(vec2) gives a random number. No flashes, nothing red.
export const skyShow = `
  vec3 skyShow(vec3 c,vec2 p,float t,float a){ // a spell: stars that swirl out of one point
    vec2 v=p-vec2(0.,.3);float r=length(v),R=.34*smoothstep(0.,3.,t);if(r>R+.03)return c;float k=smoothstep(R+.03,R*.6,r)*a,an=atan(v.y,v.x),s=an*3.-log(r+.015)*4.2+t*1.5,arm=.5+.5*cos(s);
    vec3 w=mix(vec3(1.5,1.1,.45),mix(vec3(.65,.5,1.7),vec3(.4,1.3,1.3),.5+.5*sin(r*22.-t)),smoothstep(.02,.16,r));
    c=mix(c,w*.9,pow(arm,5.)*.42*k*smoothstep(.0,.05,r));
    vec2 g=vec2((an+t*.35-log(r+.02)*1.4)*4.4563,log(r+.01)*7.+t*.9),q=floor(g),f=fract(g)-.5;q.x=mod(q.x,28.);float z=h(q);if(z>.45){vec2 o=(vec2(h(q+2.),h(q+5.))-.5)*.5;f-=o;float l=length(f),x=smoothstep(.3,0.,l)*.35+smoothstep(.06,0.,min(abs(f.x),abs(f.y)))*smoothstep(.42,0.,l);c=mix(c,vec3(1.7,1.55,1.2),x*k*(.55+.45*sin(t*3.+z*40.)));}
    return c+vec3(1.3,1.,.6)*.5*k*smoothstep(.05,0.,r);}
`;
