// What happens in the sky at round scores (showStep in src/main.js), painted by the shader of the sky. c: the sky there. p: where, 0 0 is the horizon straight ahead, a phone shows .3 to each side and .5 up. t: seconds, for 8 of them. a: 0 to 1.
// h(vec2) gives a random number. No flashes, nothing red.
export const skyShow = `
  float beat(float x){x=fract(x)*8.;return x<2.5?0.:x<3.?(x-2.5)*.5:x<3.4?.25-(x-3.)*2.4:x<4.?-.71+(x-3.4)*2.9:x<4.6?1.03-(x-4.)*2.2:x<5.?-.29+(x-4.6)*.72:x<6.4?.2*sin((x-5.)*2.244):0.;}
  float love(vec2 q){q.x=abs(q.x);q.y+=.25;return q.x+q.y>1.?length(q-vec2(.25,.75))-.3536:max(min(length(q-vec2(0.,1.)),length(q-.5*max(q.x+q.y,0.))),-1.)*sign(q.x-q.y);}
  vec3 skyShow(vec3 c,vec2 p,float t,float a){ // a heartbeat writes itself across the sky, and hearts rise from it
    if(p.y<.02||p.y>.56)return c;float x=(p.x+.62)/1.24,f=t*.42;vec3 G=vec3(1.5,1.15,.5),B=vec3(.45,1.2,1.35);
    if(x>0.&&x<1.){float y=.25+.075*beat(x*3.),w=smoothstep(.0085,.002,abs(p.y-y))*step(x,f)*mix(.55,1.,smoothstep(.5,0.,f-x));float steep=smoothstep(.02,.003,abs(p.y-y))*.35*step(x,f);c=mix(c,G,clamp(w+steep,0.,1.)*a);float d=length((p-vec2(p.x,y))*vec2(1.,1.))+abs(x-f)*1.4;c=mix(c,vec3(2.,1.8,1.3),smoothstep(.022,.0,d)*a);}
    for(int i=0;i<7;i++){float k=float(i),s=t-.9-k*.55;if(s<0.)continue;vec2 o=vec2((h(vec2(k,3.))-.5)*.56+.02*sin(s*1.6+k),.2+s*.062);float r=.026+.02*h(vec2(k,7.));vec2 q=(p-o)/(r*1.5);if(dot(q,q)>4.)continue;float d=love(q*1.1+vec2(0.,.45)-vec2(0.,.0));vec3 C=i%3==0?G:i%3==1?B:vec3(1.35,.75,1.2);c=mix(c,C,smoothstep(.06,-.02,d)*.8*a*smoothstep(0.,.5,s)*smoothstep(5.2,3.4,s));}
    return c;}
`;
