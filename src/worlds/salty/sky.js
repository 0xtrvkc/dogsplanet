// What happens in the sky at round scores (showStep in src/main.js), painted by the shader of the sky. c: the sky there. p: where, 0 0 is the horizon straight ahead, a phone shows .3 to each side and .5 up. t: seconds, for 8 of them. a: 0 to 1.
// h(vec2) gives a random number. No flashes, nothing red.
export const skyShow = `
  float crest(float x,float t,float k){return .1+k*.045+.022*sin(x*9.+t*.9+k*2.)+.012*sin(x*21.-t*1.3+k);}
  vec3 skyShow(vec3 c,vec2 p,float t,float a){ // the sea comes back for a moment, up there, and somebody jumps for joy
    if(p.y<.01||p.y>.56)return c;float up=smoothstep(0.,2.2,t)*(1.-smoothstep(6.6,8.,t));
    for(int i=0;i<3;i++){float k=2.-float(i),y=crest(p.x,t,k)*up,d=y-p.y;vec3 C=mix(vec3(.25,.95,1.),vec3(.4,.6,1.25),k*.5);c=mix(c,C,smoothstep(-.002,.004,d)*exp(-max(d,0.)*13.)*smoothstep(.0,.1,p.y)*.5*a);c=mix(c,vec3(1.5,1.7,1.5),smoothstep(.006,.0,abs(d))*.75*a*up);}
    for(int i=0;i<6;i++){float k=float(i),s=(t-1.2-k*.7)/1.9;if(s<0.||s>1.)continue;float e=mod(k,2.)<.5?1.:-1.,g=s*2.-1.;vec2 o=vec2((h(vec2(k,5.))-.5)*.34+e*g*.13,.13+(1.-g*g)*(.16+.12*h(vec2(k,9.)))),v=normalize(vec2(e*.13,-g*.34)),q=p-o;q=vec2(dot(q,v),dot(q,vec2(-v.y,v.x)));
      float r=.019+.009*h(vec2(k,2.)),b=length(q/vec2(1.7,.72))-r,f=max(abs(q.y)-(-q.x-r*1.3)*.75,max(-q.x-r*2.7,q.x+r*1.2));vec3 C=i%3==0?vec3(1.6,1.25,.6):i%3==1?vec3(.7,1.5,1.45):vec3(1.5,1.,1.35);c=mix(c,C,max(smoothstep(.004,-.002,b),smoothstep(.003,-.001,f))*a);c+=C*exp(-max(b,0.)*60.)*.16*a;}
    return c;}
`;
