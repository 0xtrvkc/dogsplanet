// What happens in the sky at round scores (showStep in src/main.js), painted by the shader of the sky. c: the sky there. p: where, 0 0 is the horizon straight ahead, a phone shows .3 to each side and .5 up. t: seconds, for 8 of them. a: 0 to 1.
// h(vec2) gives a random number. No flashes, nothing red.
export const skyShow = `
  vec3 skyShow(vec3 c,vec2 p,float t,float a){ // slow shooting stars, one after the other
    for(int i=0;i<8;i++){float f=float(i),q=(t-f*.8)/2.2;if(q<=0.||q>=1.)continue;float s=i%2==0?1.:-1.;vec2 d1=normalize(vec2(s,-.42-.2*h(vec2(f,2.)))),o=vec2(-s*(.1+.22*h(vec2(f,4.))),.34+.24*h(vec2(f,9.)))+d1*q*.42,v=p-o;float l=dot(v,-d1),w=abs(v.x*d1.y-v.y*d1.x),k=sin(q*3.1416)*a;
      c=mix(c,vec3(1.45,1.4,1.2),clamp(smoothstep(.0045,0.,w)*smoothstep(.2,0.,l)*step(0.,l)*.8+smoothstep(.013,.002,length(v)),0.,1.)*k);}
    return c;}
`;
