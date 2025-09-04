// import { portfolioData } from '@/data/portfolio';
// import { Card, CardContent } from '@/components/ui/card';
// import { Badge } from '@/components/ui/badge';
// import { Button } from '@/components/ui/button';
// import { Calendar, Clock, ArrowRight } from 'lucide-react';

// export function Blog() {
//   const { blog } = portfolioData;

//   return (
//     <section className="space-y-8">
//       <div>
//         <h2 className="text-2xl font-bold mb-4 text-foreground">Recent Posts</h2>
//         <div className="w-full h-px bg-border mb-6"></div>
//       </div>
      
//       <div className="space-y-4">
//         {blog.map((post) => (
//           <Card key={post.id} className="group hover:shadow-md transition-all duration-200">
//             <CardContent className="p-6">
//               <div className="flex flex-col md:flex-row md:items-start gap-4">
//                 <div className="flex-1 space-y-3">
//                   <div className="flex items-start justify-between gap-4">
//                     <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
//                       {post.title}
//                     </h3>
//                     {post.featured && (
//                       <Badge variant="default" className="shrink-0">
//                         Featured
//                       </Badge>
//                     )}
//                   </div>
                  
//                   <p className="text-muted-foreground leading-relaxed">
//                     {post.excerpt}
//                   </p>
                  
//                   <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
//                     <div className="flex items-center gap-1">
//                       <Calendar className="w-3 h-3" />
//                       <span>{new Date(post.date).toLocaleDateString('en-US', { 
//                         year: 'numeric', 
//                         month: 'short', 
//                         day: 'numeric' 
//                       })}</span>
//                     </div>
//                     <div className="flex items-center gap-1">
//                       <Clock className="w-3 h-3" />
//                       <span>{post.readTime}</span>
//                     </div>
//                   </div>
                  
//                   <div className="flex flex-wrap gap-2">
//                     {post.tags.map((tag, index) => (
//                       <Badge key={index} variant="secondary" className="text-xs">
//                         {tag}
//                       </Badge>
//                     ))}
//                   </div>
//                 </div>
                
//                 <Button variant="ghost" size="sm" className="shrink-0 group-hover:bg-accent">
//                   Read More
//                   <ArrowRight className="w-3 h-3 ml-1 group-hover:translate-x-1 transition-transform" />
//                 </Button>
//               </div>
//             </CardContent>
//           </Card>
//         ))}
//       </div>
      
//       <div className="text-center">
//         <Button variant="outline">
//           View All Posts
//           <ArrowRight className="w-4 h-4 ml-2" />
//         </Button>
//       </div>
//     </section>
//   );
// }
